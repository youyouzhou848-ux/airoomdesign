import {
  CreditPackageStatus,
  CreditTransType,
  creditHolds,
  creditPackages,
  creditTransactions,
  customers,
  db,
  type CreditPackage,
} from "@/db";
import {
  and,
  asc,
  desc,
  eq,
  gt,
  isNull,
  like,
  lt,
  or,
  sql,
} from "drizzle-orm";
import { nanoid } from "nanoid";
import { CREDITS_CONFIG } from "../config/credits";
import {
  creemCreditsService,
  CreemCreditsError,
  isCreemCustomerCreditsEnabled,
} from "./creem-credits";

// Re-export enums for consumers
export { CreditTransType, CreditPackageStatus };

export interface CreditBalance {
  totalCredits: number; // 总获得积分
  usedCredits: number; // 已消耗积分
  frozenCredits: number; // 冻结中积分
  availableCredits: number; // 可用积分 (total - used - frozen)
  expiringSoon: number; // 即将过期（7天内）
  plan?: "FREE" | "PRO" | "BUSINESS" | null; // 用户订阅计划
}

interface PackageAllocation {
  packageId: number;
  credits: number;
}

export class CreditService {
  /**
   * 获取用户积分余额
   */
  async getBalance(userId: string): Promise<CreditBalance> {
    const now = new Date();
    const expiringSoonDate = new Date(
      now.getTime() +
      CREDITS_CONFIG.expiration.warnBeforeDays * 24 * 60 * 60 * 1000
    );

    const packages = await db
      .select()
      .from(creditPackages)
      .where(
        and(
          eq(creditPackages.userId, userId),
          eq(creditPackages.status, CreditPackageStatus.ACTIVE),
          or(
            isNull(creditPackages.expiredAt),
            gt(creditPackages.expiredAt, now)
          )
        )
      )


    const [customer] = await db
      .select({
        plan: customers.plan,
        creemCustomerId: customers.creemCustomerId,
        creemCreditAccountId: customers.creemCreditAccountId,
      })
      .from(customers)
      .where(eq(customers.authUserId, userId))
      .limit(1);

    let totalCredits = 0;
    let usedCredits = 0;
    let frozenCredits = 0;
    let expiringSoon = 0;

    for (const pkg of packages) {
      totalCredits += pkg.initialCredits;
      usedCredits +=
        pkg.initialCredits - pkg.remainingCredits - pkg.frozenCredits;
      frozenCredits += pkg.frozenCredits;

      if (pkg.expiredAt && pkg.expiredAt <= expiringSoonDate) {
        expiringSoon += pkg.remainingCredits;
      }
    }

    const localAvailable = packages.reduce(
      (sum, p) => sum + p.remainingCredits,
      0
    );

    if (isCreemCustomerCreditsEnabled() && customer?.creemCreditAccountId) {
      const creemAvailable = await creemCreditsService.getBalance(
        customer.creemCreditAccountId
      );
      return {
        totalCredits: creemAvailable + usedCredits,
        usedCredits,
        frozenCredits,
        availableCredits: creemAvailable,
        expiringSoon: 0,
        plan: customer.plan,
      };
    }

    return {
      totalCredits,
      usedCredits,
      frozenCredits,
      availableCredits: localAvailable,
      expiringSoon,
      plan: customer?.plan,
    };
  }

  /**
   * Resolve or lazily create a Creem Customer Credits wallet for a user.
   */
  private async resolveCreemCreditAccountId(userId: string): Promise<string | null> {
    const [customer] = await db
      .select({
        id: customers.id,
        creemCustomerId: customers.creemCustomerId,
        creemCreditAccountId: customers.creemCreditAccountId,
      })
      .from(customers)
      .where(eq(customers.authUserId, userId))
      .limit(1);

    if (!customer) return null;
    if (customer.creemCreditAccountId) return customer.creemCreditAccountId;
    if (!customer.creemCustomerId) return null;

    const account = await creemCreditsService.ensureAccount(customer.creemCustomerId, {
      name: "generation",
      unitLabel: "credits",
    });

    await db
      .update(customers)
      .set({
        creemCreditAccountId: account.id,
        updatedAt: new Date(),
      })
      .where(eq(customers.id, customer.id));

    return account.id;
  }

  /**
   * 冻结/扣减积分（任务创建时调用）
   * - 开启 CREEM_CUSTOMER_CREDITS_ENABLED 且用户绑定 Creem 钱包时：
   *   使用 Creem Customer Credits `debit`（携带 moderation_id + idempotency_key），失败由 release() 撤销
   * - 否则使用本地 PostgreSQL 事务冻结，同时持久化 moderationId
   */
  async freeze(params: {
    userId: string;
    credits: number;
    videoUuid: string;
    moderationId?: string;
  }): Promise<{ success: boolean; holdId: number; creemDebitTxId?: string }> {
    const { userId, credits, videoUuid, moderationId } = params;

    if (isCreemCustomerCreditsEnabled()) {
      const [existingHold] = await db
        .select()
        .from(creditHolds)
        .where(eq(creditHolds.videoUuid, videoUuid))
        .limit(1);

      if (existingHold) {
        if (existingHold.status === "HOLDING") {
          return {
            success: true,
            holdId: existingHold.id,
            creemDebitTxId: existingHold.creemDebitTxId ?? undefined,
          };
        }
        throw new Error(`Hold already processed for video: ${videoUuid}`);
      }

      const accountId = await this.resolveCreemCreditAccountId(userId);
      if (accountId) {
        if (!moderationId || !moderationId.trim()) {
          throw new CreemCreditsError(
            "Moderation ID is required before debiting generation credits.",
            { code: "moderation_invalid", status: 400 }
          );
        }

        const debit = await creemCreditsService.debitAccount({
          accountId,
          amount: credits,
          reference: `gen:${videoUuid}`,
          idempotencyKey: `debit_${videoUuid}`,
          moderationId,
        });

        try {
          const [holdResult] = await db
            .insert(creditHolds)
            .values({
              userId,
              videoUuid,
              credits,
              status: "HOLDING",
              packageAllocation: [],
              moderationId,
              billingSource: "CREEM",
              creemAccountId: accountId,
              creemDebitTxId: debit.transactionId,
            })
            .returning({ id: creditHolds.id });

          if (!holdResult) {
            throw new Error("Failed to create credit hold");
          }

          return {
            success: true,
            holdId: holdResult.id,
            creemDebitTxId: debit.transactionId,
          };
        } catch (dbError) {
          // Best-effort reversal so the user is not charged if local hold persistence fails.
          try {
            await creemCreditsService.reverseTransaction({
              transactionId: debit.transactionId,
              idempotencyKey: `reverse_init_${videoUuid}`,
            });
          } catch (reverseError) {
            console.error(
              `[CreditService] Failed to reverse Creem debit ${debit.transactionId} after DB error:`,
              reverseError
            );
          }
          throw dbError;
        }
      }
    }

    return db.transaction(async (trx) => {
      const [existingHold] = await trx
        .select()
        .from(creditHolds)
        .where(eq(creditHolds.videoUuid, videoUuid))
        .limit(1);

      if (existingHold) {
        if (existingHold.status === "HOLDING") {
          return { success: true, holdId: existingHold.id };
        }
        throw new Error(`Hold already processed for video: ${videoUuid}`);
      }

      const now = new Date();

      const packages = await trx
        .select()
        .from(creditPackages)
        .where(
          and(
            eq(creditPackages.userId, userId),
            eq(creditPackages.status, CreditPackageStatus.ACTIVE),
            gt(creditPackages.remainingCredits, 0),
            or(
              isNull(creditPackages.expiredAt),
              gt(creditPackages.expiredAt, now)
            )
          )
        )
        .orderBy(
          sql`${creditPackages.expiredAt} is null`,
          asc(creditPackages.expiredAt),
          asc(creditPackages.createdAt)
        );

      const availableCredits = packages.reduce(
        (sum, p) => sum + p.remainingCredits,
        0
      );
      if (availableCredits < credits) {
        throw new Error(
          `Insufficient credits. Required: ${credits}, Available: ${availableCredits}`
        );
      }

      const allocation: PackageAllocation[] = [];
      let remaining = credits;

      for (const pkg of packages) {
        if (remaining <= 0) break;

        const toFreeze = Math.min(pkg.remainingCredits, remaining);
        allocation.push({ packageId: pkg.id, credits: toFreeze });

        await trx
          .update(creditPackages)
          .set({
            remainingCredits: pkg.remainingCredits - toFreeze,
            frozenCredits: pkg.frozenCredits + toFreeze,
          })
          .where(eq(creditPackages.id, pkg.id));

        remaining -= toFreeze;
      }

      const [holdResult] = await trx
        .insert(creditHolds)
        .values({
          userId,
          videoUuid,
          credits,
          status: "HOLDING",
          packageAllocation: allocation,
          moderationId: moderationId ?? null,
          billingSource: "LOCAL",
        })
        .returning({ id: creditHolds.id });

      if (!holdResult) {
        throw new Error("Failed to create credit hold");
      }

      return { success: true, holdId: holdResult.id };
    });
  }

  /**
   * 结算积分（任务成功时调用）
   */
  async settle(videoUuid: string): Promise<void> {
    await db.transaction(async (trx) => {
      const [hold] = await trx
        .select()
        .from(creditHolds)
        .where(eq(creditHolds.videoUuid, videoUuid))
        .limit(1);

      if (!hold) {
        throw new Error(`Hold not found for video: ${videoUuid}`);
      }

      if (hold.status === "SETTLED") {
        return;
      }

      if (hold.status !== "HOLDING") {
        throw new Error(`Invalid hold status: ${hold.status}`);
      }

      if (hold.billingSource === "CREEM") {
        await trx
          .update(creditHolds)
          .set({
            status: "SETTLED",
            settledAt: new Date(),
          })
          .where(eq(creditHolds.videoUuid, videoUuid));

        await trx.insert(creditTransactions).values({
          transNo: `TXN${Date.now()}${nanoid(6)}`,
          userId: hold.userId,
          transType: CreditTransType.VIDEO_CONSUME,
          credits: -hold.credits,
          balanceAfter: 0,
          videoUuid,
          holdId: hold.id,
          orderNo: hold.creemDebitTxId ?? undefined,
          remark: `Creem Customer Credits debit settled: ${videoUuid} (mod:${hold.moderationId ?? "none"})`,
        });
        return;
      }

      const allocation = hold.packageAllocation as PackageAllocation[];

      for (const { packageId, credits } of allocation) {
        const [pkg] = await trx
          .select()
          .from(creditPackages)
          .where(eq(creditPackages.id, packageId))
          .limit(1);

        if (pkg) {
          await trx
            .update(creditPackages)
            .set({
              frozenCredits: pkg.frozenCredits - credits,
            })
            .where(eq(creditPackages.id, packageId));

          const [updatedPkg] = await trx
            .select()
            .from(creditPackages)
            .where(eq(creditPackages.id, packageId))
            .limit(1);

          if (
            updatedPkg &&
            updatedPkg.remainingCredits === 0 &&
            updatedPkg.frozenCredits === 0
          ) {
            await trx
              .update(creditPackages)
              .set({ status: CreditPackageStatus.DEPLETED })
              .where(eq(creditPackages.id, packageId));
          }
        }
      }

      await trx
        .update(creditHolds)
        .set({
          status: "SETTLED",
          settledAt: new Date(),
        })
        .where(eq(creditHolds.videoUuid, videoUuid));

      const balance = await this.getBalanceInTx(trx, hold.userId);
      await trx.insert(creditTransactions).values({
        transNo: `TXN${Date.now()}${nanoid(6)}`,
        userId: hold.userId,
        transType: CreditTransType.VIDEO_CONSUME,
        credits: -hold.credits,
        balanceAfter: balance.availableCredits,
        videoUuid,
        holdId: hold.id,
        remark: `Video generation settled: ${videoUuid}`,
      });
    });
  }

  /**
   * 释放/撤销积分（任务失败时调用）
   * - Creem 账本：调用 Creem reverse 接口幂等撤销扣款后再标记 RELEASED
   * - 本地账本：事务内恢复 remainingCredits
   */
  async release(videoUuid: string): Promise<void> {
    const [existingHold] = await db
      .select()
      .from(creditHolds)
      .where(eq(creditHolds.videoUuid, videoUuid))
      .limit(1);

    if (!existingHold) {
      throw new Error(`Hold not found for video: ${videoUuid}`);
    }

    if (existingHold.status === "RELEASED") {
      return;
    }

    if (existingHold.status !== "HOLDING") {
      throw new Error(`Invalid hold status: ${existingHold.status}`);
    }

    if (existingHold.billingSource === "CREEM") {
      let reversalTxId = existingHold.creemReversalTxId ?? null;
      if (existingHold.creemDebitTxId && !reversalTxId) {
        const reversal = await creemCreditsService.reverseTransaction({
          transactionId: existingHold.creemDebitTxId,
          idempotencyKey: `reverse_${videoUuid}`,
        });
        reversalTxId = reversal.reversalTransactionId;
      }

      await db.transaction(async (trx) => {
        await trx
          .update(creditHolds)
          .set({
            status: "RELEASED",
            creemReversalTxId: reversalTxId,
            settledAt: new Date(),
          })
          .where(eq(creditHolds.videoUuid, videoUuid));

        await trx.insert(creditTransactions).values({
          transNo: `TXN${Date.now()}${nanoid(6)}`,
          userId: existingHold.userId,
          transType: CreditTransType.REFUND,
          credits: existingHold.credits,
          balanceAfter: 0,
          videoUuid,
          holdId: existingHold.id,
          orderNo: reversalTxId ?? existingHold.creemDebitTxId ?? undefined,
          remark: `Video generation failed, Creem debit reversed: ${videoUuid}`,
        });
      });
      return;
    }

    await db.transaction(async (trx) => {
      const [hold] = await trx
        .select()
        .from(creditHolds)
        .where(eq(creditHolds.videoUuid, videoUuid))
        .limit(1);

      if (!hold) {
        throw new Error(`Hold not found for video: ${videoUuid}`);
      }

      if (hold.status === "RELEASED") {
        return;
      }

      if (hold.status !== "HOLDING") {
        throw new Error(`Invalid hold status: ${hold.status}`);
      }

      const allocation = hold.packageAllocation as PackageAllocation[];

      for (const { packageId, credits } of allocation) {
        const [pkg] = await trx
          .select()
          .from(creditPackages)
          .where(eq(creditPackages.id, packageId))
          .limit(1);

        if (pkg) {
          await trx
            .update(creditPackages)
            .set({
              remainingCredits: pkg.remainingCredits + credits,
              frozenCredits: pkg.frozenCredits - credits,
            })
            .where(eq(creditPackages.id, packageId));
        }
      }

      await trx
        .update(creditHolds)
        .set({
          status: "RELEASED",
          settledAt: new Date(),
        })
        .where(eq(creditHolds.videoUuid, videoUuid));

      const balance = await this.getBalanceInTx(trx, hold.userId);
      await trx.insert(creditTransactions).values({
        transNo: `TXN${Date.now()}${nanoid(6)}`,
        userId: hold.userId,
        transType: CreditTransType.REFUND,
        credits: 0,
        balanceAfter: balance.availableCredits,
        videoUuid,
        holdId: hold.id,
        remark: `Video generation failed, credits released: ${videoUuid}`,
      });
    });
  }

  /**
   * 充值积分
   */
  async recharge(params: {
    userId: string;
    credits: number;
    orderNo: string;
    transType?: CreditTransType;
    expiryDays?: number;
    remark?: string;
  }): Promise<{ packageId: number }> {
    const transType = params.transType || CreditTransType.ORDER_PAY;
    const expiryDays =
      params.expiryDays ?? CREDITS_CONFIG.expiration.purchaseDays;
    const expiredAt = new Date(Date.now() + expiryDays * 24 * 60 * 60 * 1000);

    return db.transaction(async (trx) => {
      // Serialize concurrent webhook deliveries for the same orderNo atomically
      if (params.orderNo) {
        await trx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${params.orderNo}))`);
        const [existingPkg] = await trx
          .select({ id: creditPackages.id })
          .from(creditPackages)
          .where(eq(creditPackages.orderNo, params.orderNo))
          .limit(1);
        if (existingPkg) {
          return { packageId: existingPkg.id };
        }
      }

      const [pkgResult] = await trx
        .insert(creditPackages)
        .values({
          userId: params.userId,
          initialCredits: params.credits,
          remainingCredits: params.credits,
          frozenCredits: 0,
          transType,
          orderNo: params.orderNo,
          status: CreditPackageStatus.ACTIVE,
          expiredAt,
          updatedAt: new Date(),
        })
        .returning({ id: creditPackages.id });

      if (!pkgResult) {
        throw new Error("Failed to create credit package");
      }

      const balance = await this.getBalanceInTx(trx, params.userId);
      await trx.insert(creditTransactions).values({
        transNo: `TXN${Date.now()}${nanoid(6)}`,
        userId: params.userId,
        transType,
        credits: params.credits,
        balanceAfter: balance.availableCredits,
        packageId: pkgResult.id,
        orderNo: params.orderNo,
        remark: params.remark || `Recharge: ${params.orderNo}`,
      });

      return { packageId: pkgResult.id };
    });
  }

  /**
   * 退款/拒付自动回收对应订单剩余积分
   * - 仅作废该笔订单尚未消耗的 remainingCredits（状态置为 EXPIRED），并写入负数流水
   * - 幂等：重复收到同一订单的退款/拒付通知不会重复扣减
   */
  async clawbackByOrderId(params: {
    orderId: string;
    userId?: string;
    reason?: string;
  }): Promise<{ reclaimedCredits: number; packagesAffected: number }> {
    const { orderId, userId, reason } = params;
    const lockKey = `clawback_${orderId}`;

    return db.transaction(async (trx) => {
      await trx.execute(sql`SELECT pg_advisory_xact_lock(hashtext(${lockKey}))`);

      const orderMatch = or(
        eq(creditPackages.orderNo, `wa_ord_${orderId}`),
        like(creditPackages.orderNo, `wa_sub_${orderId}_%`),
        eq(creditPackages.orderNo, orderId)
      );

      const whereClause = userId
        ? and(
            orderMatch,
            eq(creditPackages.userId, userId),
            eq(creditPackages.status, CreditPackageStatus.ACTIVE)
          )
        : and(orderMatch, eq(creditPackages.status, CreditPackageStatus.ACTIVE));

      const activePackages = await trx
        .select()
        .from(creditPackages)
        .where(whereClause);

      if (activePackages.length === 0) {
        return { reclaimedCredits: 0, packagesAffected: 0 };
      }

      let reclaimedCredits = 0;
      let targetUserId = userId || activePackages[0].userId;

      for (const pkg of activePackages) {
        const toReclaim = Math.max(0, pkg.remainingCredits);
        reclaimedCredits += toReclaim;
        targetUserId = pkg.userId;

        await trx
          .update(creditPackages)
          .set({
            remainingCredits: 0,
            status: CreditPackageStatus.EXPIRED,
            updatedAt: new Date(),
          })
          .where(eq(creditPackages.id, pkg.id));
      }

      if (reclaimedCredits > 0) {
        const balance = await this.getBalanceInTx(trx, targetUserId);
        await trx.insert(creditTransactions).values({
          transNo: `TXN${Date.now()}${nanoid(6)}`,
          userId: targetUserId,
          transType: CreditTransType.SYSTEM_ADJUST,
          credits: -reclaimedCredits,
          balanceAfter: balance.availableCredits,
          orderNo: `wa_refund_${orderId}`,
          remark: reason || `Refund clawback for order ${orderId}`,
        });
      }

      return {
        reclaimedCredits,
        packagesAffected: activePackages.length,
      };
    });
  }

  /**
   * 新用户赠送积分
   * - 幂等性：通过 transType=NEW_USER 检查防止重复发放
   * - 配置：在 src/config/pricing-user.ts 中统一管理
   */
  async grantNewUserCredits(userId: string): Promise<void> {
    const { registerGift } = CREDITS_CONFIG;

    if (!registerGift.enabled) {
      console.log(`[Credit] New user gift disabled, skipping for user: ${userId}`);
      return;
    }

    // 检查是否已经发放过（幂等性保证）
    const [existing] = await db
      .select()
      .from(creditPackages)
      .where(
        and(
          eq(creditPackages.userId, userId),
          eq(creditPackages.transType, CreditTransType.NEW_USER)
        )
      )
      .limit(1);

    if (existing) {
      console.log(`[Credit] User ${userId} already received welcome credits, skipping`);
      return;
    }

    // 发放新用户积分
    await this.recharge({
      userId,
      credits: registerGift.amount,
      orderNo: `NEW_USER_${userId}`,
      transType: CreditTransType.NEW_USER,
      expiryDays: registerGift.expireDays,
      remark: "New user welcome credits",
    });

    console.log(`[Credit] Granted ${registerGift.amount} welcome credits to new user: ${userId} (expires in ${registerGift.expireDays} days)`);
  }

  /**
   * 过期积分处理（定时任务调用）
   */
  async expireCredits(): Promise<number> {
    const now = new Date();

    const result = await db
      .update(creditPackages)
      .set({ status: CreditPackageStatus.EXPIRED })
      .where(
        and(
          eq(creditPackages.status, CreditPackageStatus.ACTIVE),
          lt(creditPackages.expiredAt, now),
          gt(creditPackages.remainingCredits, 0),
          eq(creditPackages.frozenCredits, 0)
        )
      )
      .returning({ id: creditPackages.id });

    return result.length;
  }

  /**
   * 获取积分历史
   */
  async getHistory(
    userId: string,
    options?: {
      limit?: number;
      offset?: number;
      transType?: CreditTransType;
    }
  ) {
    const limit = options?.limit || 20;
    const offset = options?.offset || 0;

    const filters = [eq(creditTransactions.userId, userId)];
    if (options?.transType) {
      filters.push(eq(creditTransactions.transType, options.transType));
    }

    const records = await db
      .select()
      .from(creditTransactions)
      .where(and(...filters))
      .orderBy(desc(creditTransactions.createdAt))
      .limit(limit)
      .offset(offset);

    const [countResult] = await db
      .select({ count: sql<number>`count(*)` })
      .from(creditTransactions)
      .where(and(...filters));

    const total = Number(countResult?.count ?? 0);

    return { records, total };
  }

  /**
   * 事务内获取余额（内部方法）
   */
  private async getBalanceInTx(
    trx: Pick<typeof db, "select">,
    userId: string
  ): Promise<CreditBalance> {
    const now = new Date();

    const packages = await trx
      .select()
      .from(creditPackages)
      .where(
        and(
          eq(creditPackages.userId, userId),
          eq(creditPackages.status, CreditPackageStatus.ACTIVE),
          or(
            isNull(creditPackages.expiredAt),
            gt(creditPackages.expiredAt, now)
          )
        )
      );

    let totalCredits = 0;
    let usedCredits = 0;
    let frozenCredits = 0;

    for (const pkg of packages) {
      totalCredits += pkg.initialCredits;
      usedCredits +=
        pkg.initialCredits - pkg.remainingCredits - pkg.frozenCredits;
      frozenCredits += pkg.frozenCredits;
    }

    return {
      totalCredits,
      usedCredits,
      frozenCredits,
      availableCredits: packages.reduce(
        (sum: number, p: CreditPackage) => sum + p.remainingCredits,
        0
      ),
      expiringSoon: 0,
    };
  }
}

export const creditService = new CreditService();
