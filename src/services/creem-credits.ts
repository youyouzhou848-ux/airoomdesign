/**
 * Creem Customer Credits Service
 *
 * Implements Creem Gen AI Technical Integration Guide:
 * - Wallet discovery / creation per Creem customer_id
 * - Balance lookup
 * - Moderation-bound idempotent debit (`moderation_id` + `idempotency_key`)
 * - Idempotent transaction reversal on generation failure
 *
 * Docs:
 * - https://docs.creem.io/merchant-of-record/account-reviews/gen-ai-technical-integration-guide
 * - https://docs.creem.io/api-reference/customer-credits
 */

import { env } from "../env.mjs";

export type CreemCreditsErrorCode =
  | "not_configured"
  | "invalid_request"
  | "insufficient_balance"
  | "moderation_invalid"
  | "upstream_unavailable";

export class CreemCreditsError extends Error {
  public readonly code: CreemCreditsErrorCode;
  public readonly status: number;
  public readonly upstreamCode?: string;

  constructor(
    message: string,
    options: {
      code: CreemCreditsErrorCode;
      status: number;
      upstreamCode?: string;
    }
  ) {
    super(message);
    this.name = "CreemCreditsError";
    this.code = options.code;
    this.status = options.status;
    this.upstreamCode = options.upstreamCode;
  }
}

export interface CreemCreditAccount {
  id: string;
  customerId: string;
  name?: string;
  unitLabel?: string;
  balance?: number;
}

export interface CreemDebitParams {
  accountId: string;
  amount: number;
  reference: string;
  idempotencyKey: string;
  moderationId: string;
}

export interface CreemDebitResult {
  transactionId: string;
  balanceAfter?: number;
}

export interface CreemReverseParams {
  transactionId: string;
  idempotencyKey: string;
}

export interface CreemReverseResult {
  reversalTransactionId: string;
  balanceAfter?: number;
}

export interface CreemCreditParams {
  accountId: string;
  amount: number;
  reference: string;
  idempotencyKey: string;
}

const REQUEST_TIMEOUT_MS = 8000;

export function isCreemCustomerCreditsEnabled(): boolean {
  const flag = (env.CREEM_CUSTOMER_CREDITS_ENABLED ?? "").trim().toLowerCase();
  return flag === "true" || flag === "1";
}

function getCreemConfig(): { apiKey: string; baseUrl: string } {
  const apiKey = env.CREEM_API_KEY?.trim() || "";
  if (!apiKey || apiKey === "creem_sk_your_api_key") {
    throw new CreemCreditsError("Creem API key is not configured.", {
      code: "not_configured",
      status: 503,
    });
  }
  const baseUrl = apiKey.startsWith("creem_test_")
    ? "https://test-api.creem.io"
    : "https://api.creem.io";
  return { apiKey, baseUrl };
}

function parseNumericBalance(value: unknown): number | undefined {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) return parsed;
  }
  return undefined;
}

async function creemRequest<T>(
  method: "GET" | "POST",
  path: string,
  body?: Record<string, unknown>
): Promise<T> {
  const { apiKey, baseUrl } = getCreemConfig();

  let response: Response;
  try {
    response = await fetch(`${baseUrl}${path}`, {
      method,
      headers: {
        "x-api-key": apiKey,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
  } catch {
    throw new CreemCreditsError(
      "Credit billing service is temporarily unavailable. Please try again later.",
      { code: "upstream_unavailable", status: 503 }
    );
  }

  let data: unknown = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const errObj =
      data && typeof data === "object"
        ? ((data as Record<string, unknown>).error as Record<string, unknown> | undefined) ??
          (data as Record<string, unknown>)
        : undefined;
    const upstreamCode =
      typeof errObj?.code === "string" ? errObj.code : undefined;
    const upstreamMsg =
      typeof errObj?.message === "string" ? errObj.message : undefined;

    if (upstreamCode === "insufficient_balance" || response.status === 422) {
      throw new CreemCreditsError(
        upstreamMsg || "Insufficient credits in your account.",
        { code: "insufficient_balance", status: 402, upstreamCode }
      );
    }

    if (upstreamCode?.startsWith("moderation_")) {
      throw new CreemCreditsError(
        upstreamMsg || "Content moderation verification failed for this credit debit.",
        { code: "moderation_invalid", status: 400, upstreamCode }
      );
    }

    if (response.status >= 400 && response.status < 500) {
      throw new CreemCreditsError(
        upstreamMsg || `Creem Customer Credits request rejected (${response.status}).`,
        { code: "invalid_request", status: 400, upstreamCode }
      );
    }

    throw new CreemCreditsError(
      "Credit billing service is temporarily unavailable. Please try again later.",
      { code: "upstream_unavailable", status: 503, upstreamCode }
    );
  }

  if (!data || typeof data !== "object") {
    throw new CreemCreditsError("Invalid response from Creem Customer Credits API.", {
      code: "upstream_unavailable",
      status: 503,
    });
  }

  return data as T;
}

export class CreemCreditsService {
  /**
   * Find an existing credit wallet for a Creem customer, or create one if absent.
   */
  async ensureAccount(
    customerId: string,
    options?: { name?: string; unitLabel?: string; initialBalance?: number }
  ): Promise<CreemCreditAccount> {
    if (!customerId.trim()) {
      throw new CreemCreditsError("Missing Creem customer ID.", {
        code: "invalid_request",
        status: 400,
      });
    }

    const name = options?.name ?? "generation";
    const unitLabel = options?.unitLabel ?? "credits";

    // Try discovering an existing wallet first to avoid duplicates.
    try {
      const list = await creemRequest<{
        items?: Array<Record<string, unknown>>;
        data?: Array<Record<string, unknown>>;
      }>(
        "GET",
        `/v1/customer-credits/accounts?customer_id=${encodeURIComponent(customerId)}`
      );
      const accounts = Array.isArray(list.items)
        ? list.items
        : Array.isArray(list.data)
          ? list.data
          : [];
      const existing =
        accounts.find(
          (a) =>
            a.customer_id === customerId &&
            (a.name === name || !name) &&
            typeof a.id === "string"
        ) ??
        accounts.find(
          (a) => a.customer_id === customerId && typeof a.id === "string"
        );

      if (existing && typeof existing.id === "string") {
        return {
          id: existing.id,
          customerId,
          name: typeof existing.name === "string" ? existing.name : undefined,
          unitLabel:
            typeof existing.unit_label === "string"
              ? existing.unit_label
              : undefined,
          balance: parseNumericBalance(existing.balance),
        };
      }
    } catch (err) {
      // If lookup fails due to upstream outage, surface it; otherwise fall through to create.
      if (err instanceof CreemCreditsError && err.code === "upstream_unavailable") {
        throw err;
      }
    }

    const payload: Record<string, unknown> = {
      customer_id: customerId,
      name,
      unit_label: unitLabel,
    };
    if (options?.initialBalance && options.initialBalance > 0) {
      payload.initial_balance = String(options.initialBalance);
    }

    const created = await creemRequest<Record<string, unknown>>(
      "POST",
      "/v1/customer-credits/accounts",
      payload
    );

    if (typeof created.id !== "string" || !created.id.trim()) {
      throw new CreemCreditsError("Creem did not return a valid credit account ID.", {
        code: "upstream_unavailable",
        status: 503,
      });
    }

    return {
      id: created.id,
      customerId,
      name: typeof created.name === "string" ? created.name : name,
      unitLabel:
        typeof created.unit_label === "string" ? created.unit_label : unitLabel,
      balance: parseNumericBalance(created.balance),
    };
  }

  /**
   * Fetch current wallet balance from Creem.
   */
  async getBalance(accountId: string): Promise<number> {
    if (!accountId.trim()) {
      throw new CreemCreditsError("Missing Creem credit account ID.", {
        code: "invalid_request",
        status: 400,
      });
    }

    const data = await creemRequest<Record<string, unknown>>(
      "GET",
      `/v1/customer-credits/accounts/${encodeURIComponent(accountId)}/balance`
    );

    const balance = parseNumericBalance(data.balance ?? data.available_balance);
    if (balance === undefined) {
      throw new CreemCreditsError("Invalid balance returned by Creem.", {
        code: "upstream_unavailable",
        status: 503,
      });
    }
    return balance;
  }

  /**
   * Debit credits for a moderated AI generation.
   * Requires both `moderationId` and `idempotencyKey` per Creem Gen AI compliance rules.
   */
  async debitAccount(params: CreemDebitParams): Promise<CreemDebitResult> {
    if (!params.accountId.trim()) {
      throw new CreemCreditsError("Missing Creem credit account ID.", {
        code: "invalid_request",
        status: 400,
      });
    }
    if (!Number.isFinite(params.amount) || params.amount <= 0) {
      throw new CreemCreditsError("Debit amount must be a positive number.", {
        code: "invalid_request",
        status: 400,
      });
    }
    if (!params.moderationId.trim()) {
      throw new CreemCreditsError(
        "Moderation ID is required before debiting generation credits.",
        { code: "moderation_invalid", status: 400 }
      );
    }
    if (!params.idempotencyKey.trim()) {
      throw new CreemCreditsError("Idempotency key is required for credit debits.", {
        code: "invalid_request",
        status: 400,
      });
    }

    try {
      return await this.debitOnce(params);
    } catch (err) {
      // Timeout/5xx is ambiguous: the debit may have executed remotely before the
      // response was lost. Retrying ONCE with the SAME idempotency key is safe —
      // Creem returns the original transaction instead of double-charging — and
      // resolves the orphaned-debit window (charged with no local hold record).
      if (err instanceof CreemCreditsError && err.code === "upstream_unavailable") {
        return await this.debitOnce(params);
      }
      throw err;
    }
  }

  private async debitOnce(params: CreemDebitParams): Promise<CreemDebitResult> {
    const data = await creemRequest<Record<string, unknown>>(
      "POST",
      `/v1/customer-credits/accounts/${encodeURIComponent(params.accountId)}/debit`,
      {
        amount: String(params.amount),
        reference: params.reference,
        idempotency_key: params.idempotencyKey,
        moderation_id: params.moderationId,
      }
    );

    const txId =
      typeof data.id === "string"
        ? data.id
        : typeof data.transaction_id === "string"
          ? data.transaction_id
          : undefined;

    if (!txId) {
      throw new CreemCreditsError("Creem debit did not return a transaction ID.", {
        code: "upstream_unavailable",
        status: 503,
      });
    }

    return {
      transactionId: txId,
      balanceAfter: parseNumericBalance(data.balance_after ?? data.balance),
    };
  }

  /**
   * Reverse a previous debit transaction when video generation fails.
   */
  async reverseTransaction(params: CreemReverseParams): Promise<CreemReverseResult> {
    if (!params.transactionId.trim()) {
      throw new CreemCreditsError("Missing transaction ID for reversal.", {
        code: "invalid_request",
        status: 400,
      });
    }
    if (!params.idempotencyKey.trim()) {
      throw new CreemCreditsError("Idempotency key is required for reversal.", {
        code: "invalid_request",
        status: 400,
      });
    }

    const data = await creemRequest<Record<string, unknown>>(
      "POST",
      `/v1/customer-credits/transactions/${encodeURIComponent(params.transactionId)}/reverse`,
      {
        idempotency_key: params.idempotencyKey,
      }
    );

    const reversalId =
      typeof data.id === "string"
        ? data.id
        : typeof data.transaction_id === "string"
          ? data.transaction_id
          : `rev_${params.transactionId}`;

    return {
      reversalTransactionId: reversalId,
      balanceAfter: parseNumericBalance(data.balance_after ?? data.balance),
    };
  }

  /**
   * Credit a customer wallet (e.g., migrating legacy local balance or granting welcome credits).
   */
  async creditAccount(params: CreemCreditParams): Promise<{ transactionId: string }> {
    if (!params.accountId.trim() || !params.idempotencyKey.trim()) {
      throw new CreemCreditsError("Account ID and idempotency key are required.", {
        code: "invalid_request",
        status: 400,
      });
    }
    if (!Number.isFinite(params.amount) || params.amount <= 0) {
      throw new CreemCreditsError("Credit amount must be positive.", {
        code: "invalid_request",
        status: 400,
      });
    }

    const data = await creemRequest<Record<string, unknown>>(
      "POST",
      `/v1/customer-credits/accounts/${encodeURIComponent(params.accountId)}/credit`,
      {
        amount: String(params.amount),
        reference: params.reference,
        idempotency_key: params.idempotencyKey,
      }
    );

    const txId =
      typeof data.id === "string"
        ? data.id
        : typeof data.transaction_id === "string"
          ? data.transaction_id
          : undefined;

    if (!txId) {
      throw new CreemCreditsError("Creem credit did not return a transaction ID.", {
        code: "upstream_unavailable",
        status: 503,
      });
    }

    return { transactionId: txId };
  }
}

export const creemCreditsService = new CreemCreditsService();
