"use client";

import { useCallback, useEffect } from "react";
import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export interface CreditBalance {
  totalCredits: number;
  usedCredits: number;
  frozenCredits: number;
  availableCredits: number;
  expiringSoon: number;
  plan?: "FREE" | "PRO" | "BUSINESS" | null;
}

interface CreditsState {
  // 状态
  userId: string | null;
  requestSeq: number;
  balance: CreditBalance | null;
  isLoading: boolean;
  error: string | null;
  transientRetryCount: number;
  lastFetchedAt: number | null;

  // 操作
  syncUser: (userId: string | null) => void;
  setBalance: (balance: CreditBalance) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // 乐观更新
  optimisticFreeze: (credits: number) => void;
  optimisticRelease: (credits: number) => void;

  // 数据获取
  fetchBalance: (
    forceOrUserId?: boolean | string | null,
    targetUserId?: string | null
  ) => Promise<void>;
  invalidate: () => void;
  reset: () => void;
}

const CACHE_DURATION = 30 * 1000; // 30 seconds
const MAX_TRANSIENT_RETRIES = 2;
const RETRY_BASE_DELAY_MS = 5 * 1000;

let inFlightFetch: {
  userId: string;
  seq: number;
  promise: Promise<void>;
} | null = null;

export const useCreditsStore = create<CreditsState>()(
  devtools(
    persist(
      (set, get) => ({
        // 初始状态
        userId: null,
        requestSeq: 0,
        balance: null,
        isLoading: false,
        error: null,
        transientRetryCount: 0,
        lastFetchedAt: null,

        // 按用户隔离缓存：切换用户或登出时清空旧数据并递增序号以丢弃在途旧响应
        syncUser: (nextUserId) => {
          const { userId, requestSeq } = get();
          if (userId === nextUserId) return;
          inFlightFetch = null;
          set({
            userId: nextUserId,
            requestSeq: requestSeq + 1,
            balance: null,
            isLoading: false,
            error: null,
            transientRetryCount: 0,
            lastFetchedAt: null,
          });
        },

        // 基础操作
        setBalance: (balance) =>
          set({ balance, lastFetchedAt: Date.now(), error: null }),
        setLoading: (isLoading) => set({ isLoading }),
        setError: (error) => set({ error, isLoading: false }),

        // 乐观更新 - 冻结积分
        optimisticFreeze: (credits) => {
          const { balance } = get();
          if (!balance) return;

          set({
            balance: {
              ...balance,
              availableCredits: balance.availableCredits - credits,
              frozenCredits: balance.frozenCredits + credits,
            },
          });
        },

        // 乐观更新 - 释放积分
        optimisticRelease: (credits) => {
          const { balance } = get();
          if (!balance) return;

          set({
            balance: {
              ...balance,
              availableCredits: balance.availableCredits + credits,
              frozenCredits: balance.frozenCredits - credits,
            },
          });
        },

        // 获取积分余额（按 userId 隔离并通过 requestSeq 防止登出/切号后旧响应回写）
        fetchBalance: async (forceOrUserId, targetUserId) => {
          const force = typeof forceOrUserId === "boolean" ? forceOrUserId : false;
          const explicitUserId =
            typeof forceOrUserId === "boolean" ? targetUserId : forceOrUserId;
          const effectiveUserId =
            explicitUserId !== undefined ? explicitUserId : get().userId;

          if (!effectiveUserId) {
            return;
          }

          if (get().userId !== effectiveUserId) {
            get().syncUser(effectiveUserId);
          }

          const { isLoading, lastFetchedAt, userId, requestSeq } = get();

          // 复用同一用户的在途请求，确保调用方（含 force 刷新）真正等待余额返回
          if (
            isLoading &&
            userId === effectiveUserId &&
            inFlightFetch &&
            inFlightFetch.userId === effectiveUserId &&
            inFlightFetch.seq === requestSeq
          ) {
            return inFlightFetch.promise;
          }

          // 使用同一用户的有效缓存（非 force 模式下）
          if (
            !force &&
            userId === effectiveUserId &&
            lastFetchedAt &&
            Date.now() - lastFetchedAt < CACHE_DURATION
          ) {
            return;
          }

          const seq = requestSeq + 1;
          set({
            userId: effectiveUserId,
            requestSeq: seq,
            isLoading: true,
            error: null,
          });

          const promise = (async () => {
            try {
              const response = await fetch("/api/v1/credit/balance");
              if (get().requestSeq !== seq || get().userId !== effectiveUserId) {
                return;
              }
              if (response.status === 401) {
                // 401 时只清空余额并保留 userId + 冷却时间戳，避免 useCredits 触发无限重试循环
                set({
                  userId: effectiveUserId,
                  balance: null,
                  isLoading: false,
                  lastFetchedAt: Date.now(),
                  error: "Unauthorized",
                  transientRetryCount: 0,
                });
                return;
              }
              if (!response.ok) {
                throw new Error("Failed to fetch balance");
              }

              const { data } = await response.json();
              if (get().requestSeq !== seq || get().userId !== effectiveUserId) {
                return;
              }
              set({
                balance: data,
                isLoading: false,
                lastFetchedAt: Date.now(),
                error: null,
                transientRetryCount: 0,
              });
            } catch (error) {
              if (get().requestSeq !== seq || get().userId !== effectiveUserId) {
                return;
              }
              set((state) => ({
                error: error instanceof Error ? error.message : "Unknown error",
                isLoading: false,
                transientRetryCount: state.transientRetryCount + 1,
              }));
            }
          })().finally(() => {
            if (inFlightFetch?.seq === seq) {
              inFlightFetch = null;
            }
          });

          inFlightFetch = { userId: effectiveUserId, seq, promise };
          return promise;
        },

        // 使缓存失效
        invalidate: () => set({ lastFetchedAt: null }),

        // 重置状态（显式登出时调用，递增 requestSeq 阻止在途请求回写）
        reset: () => {
          inFlightFetch = null;
          set((state) => ({
            userId: null,
            requestSeq: state.requestSeq + 1,
            balance: null,
            isLoading: false,
            error: null,
            transientRetryCount: 0,
            lastFetchedAt: null,
          }));
        },
      }),
      {
        name: "credits-storage",
        partialize: (state) => ({
          userId: state.userId,
          balance: state.balance,
          lastFetchedAt: state.lastFetchedAt,
        }),
      }
    ),
    { name: "CreditsStore" }
  )
);

// ============================================
// React Hooks
// ============================================

export type UseCreditsInput =
  | string
  | null
  | undefined
  | { enabled?: boolean; userId?: string | null };

/** 获取积分余额（按 userId 隔离缓存；未传 userId 或 enabled=false 时不请求） */
export function useCredits(input?: UseCreditsInput) {
  let resolvedUserId: string | null = null;
  let enabled = false;
  let hasExplicitUserId = false;

  if (typeof input === "string") {
    resolvedUserId = input || null;
    enabled = Boolean(resolvedUserId);
    hasExplicitUserId = true;
  } else if (input === null) {
    resolvedUserId = null;
    enabled = false;
    hasExplicitUserId = true;
  } else if (typeof input === "object" && input !== null) {
    resolvedUserId = input.userId ?? null;
    hasExplicitUserId = "userId" in input;
    enabled = Boolean(input.enabled ?? resolvedUserId) && Boolean(resolvedUserId);
  }

  const {
    userId: storeUserId,
    balance: storeBalance,
    isLoading,
    error,
    transientRetryCount,
    syncUser,
    fetchBalance,
    optimisticFreeze,
    optimisticRelease,
    invalidate,
    reset,
  } = useCreditsStore();

  useEffect(() => {
    if (enabled && resolvedUserId) {
      const state = useCreditsStore.getState();
      if (state.userId !== resolvedUserId) {
        syncUser(resolvedUserId);
        fetchBalance(false, resolvedUserId);
        return;
      }
      const hasFreshCache =
        state.lastFetchedAt !== null &&
        Date.now() - state.lastFetchedAt < CACHE_DURATION;
      // 有错误时统一交给下方的退避重试 effect（401 不重试、非 401 严格受 MAX_TRANSIENT_RETRIES 上限约束），避免重挂载绕过退避与上限
      if (!state.error && !hasFreshCache) {
        fetchBalance(false, resolvedUserId);
      }
    } else if (hasExplicitUserId && !resolvedUserId && storeUserId !== null) {
      reset();
    }
  }, [enabled, resolvedUserId, hasExplicitUserId, storeUserId, syncUser, fetchBalance, reset]);

  // 非 401 瞬时错误的有上限退避自动恢复（全局最多重试 2 次：5s / 10s），401 永不自动重试
  useEffect(() => {
    if (
      !enabled ||
      !resolvedUserId ||
      storeUserId !== resolvedUserId ||
      !error ||
      error === "Unauthorized" ||
      transientRetryCount > MAX_TRANSIENT_RETRIES
    ) {
      return;
    }
    const delayMs = RETRY_BASE_DELAY_MS * Math.max(1, transientRetryCount);
    const timerId = setTimeout(() => {
      const current = useCreditsStore.getState();
      if (
        current.userId !== resolvedUserId ||
        !current.error ||
        current.error === "Unauthorized" ||
        current.transientRetryCount > MAX_TRANSIENT_RETRIES
      ) {
        return;
      }
      fetchBalance(true, resolvedUserId);
    }, delayMs);

    return () => clearTimeout(timerId);
  }, [enabled, resolvedUserId, storeUserId, error, transientRetryCount, fetchBalance]);

  const balance =
    enabled && resolvedUserId && storeUserId === resolvedUserId
      ? storeBalance
      : null;

  const refetch = useCallback(
    () => fetchBalance(true, resolvedUserId),
    [fetchBalance, resolvedUserId]
  );

  return {
    balance,
    isLoading,
    error,
    refetch,
    optimisticFreeze,
    optimisticRelease,
    invalidate,
    reset,
  };
}

/** 获取可用积分数量 */
export function useAvailableCredits(): number {
  return useCreditsStore((state) => state.balance?.availableCredits ?? 0);
}

/** 检查积分是否足够 */
export function useHasEnoughCredits(required: number): boolean {
  const available = useAvailableCredits();
  return available >= required;
}
