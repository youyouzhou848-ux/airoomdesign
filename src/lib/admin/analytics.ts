import { db } from "@/db";
import { sql } from "drizzle-orm";

export type TimeRange = "today" | "7d" | "30d" | "90d" | "all";

export interface Stats {
  totalUsers: number;
  totalOrders: number;
  paidOrders: number;
  totalVideos: number;
  firstVideoConversionRate: number;
  paymentConversionRate: number;
  videoSuccessRate: number;
  usersWithoutVideos: number;
}

export interface FunnelData {
  registeredUsers: number;
  firstVideoUsers: number;
  successfulFirstVideoUsers: number;
}

export interface TrendDataPoint {
  date: string;
  registeredUsers: number;
  firstVideoUsers: number;
  successfulFirstVideoUsers: number;
  firstVideoConversionRate: number;
  firstVideoSuccessRate: number;
}

export interface AnalyticsData {
  stats: Stats;
  funnel: FunnelData;
  trend: TrendDataPoint[];
}

// Keep existing client prop names. A hold represents one render or one TTS segment.
// Aggregate each ledger separately so many segments cannot multiply an order.
type Cohort = {
  day: string;
  registered: number;
  attempted: number;
  activated: number;
  jobs: number;
  settled: number;
  released: number;
  grants: number;
  orders: number;
  buyers: number;
};
const rate = (n: number, d: number) =>
  d ? Math.round((n * 1000) / d) / 10 : 0;

export function summarize(rows: Cohort[]): AnalyticsData {
  const sum = (key: Exclude<keyof Cohort, "day">) =>
    rows.reduce((n, r) => n + r[key], 0);
  const totalUsers = sum("registered"),
    firstVideoUsers = sum("attempted");
  return {
    stats: {
      totalUsers,
      totalOrders: sum("grants"),
      paidOrders: sum("orders"),
      totalVideos: sum("jobs"),
      firstVideoConversionRate: rate(firstVideoUsers, totalUsers),
      paymentConversionRate: rate(sum("buyers"), totalUsers),
      videoSuccessRate: rate(sum("settled"), sum("settled") + sum("released")),
      usersWithoutVideos: totalUsers - firstVideoUsers,
    },
    funnel: {
      registeredUsers: totalUsers,
      firstVideoUsers,
      successfulFirstVideoUsers: sum("activated"),
    },
    trend: rows.map((r) => ({
      date: r.day,
      registeredUsers: r.registered,
      firstVideoUsers: r.attempted,
      successfulFirstVideoUsers: r.activated,
      firstVideoConversionRate: rate(r.attempted, r.registered),
      firstVideoSuccessRate: rate(r.activated, r.attempted),
    })),
  };
}

function getExcludedAdminEmails(): string[] {
  return (process.env.ADMIN_EMAIL ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

class AnalyticsService {
  async getAnalyticsData(range: TimeRange): Promise<AnalyticsData> {
    const days = { today: 1, "7d": 7, "30d": 30, "90d": 90, all: 0 }[range];
    if (typeof days !== "number") throw new Error("Invalid analytics range");
    const adminEmails = getExcludedAdminEmails();
    const adminEmailFilter =
      adminEmails.length > 0
        ? sql`AND coalesce(lower(email), '') NOT IN (${sql.join(
            adminEmails.map((email) => sql`${email}`),
            sql`, `
          )})`
        : sql``;
    const rows = await db.execute<Cohort>(sql`
      WITH cohort AS (
        SELECT id, ("createdAt"+interval '8 hours')::date AS day
        FROM "user" WHERE "isAdmin" IS FALSE ${adminEmailFilter} AND
        (${days}=0 OR ("createdAt"+interval '8 hours')::date >=
          (now() AT TIME ZONE 'Asia/Shanghai')::date - ${days}::integer + 1)
      ), jobs AS (
        SELECT user_id,count(*) AS attempts,
          count(*) FILTER(WHERE status='SETTLED') AS settled,
          count(*) FILTER(WHERE status='RELEASED') AS released
        FROM credit_holds JOIN cohort c ON c.id=credit_holds.user_id
        WHERE left(credit_holds.video_uuid, 5) = 'room_'
        GROUP BY user_id
      ), sales AS (
        SELECT user_id,count(*) AS grants,count(DISTINCT order_no) AS orders
        FROM credit_transactions t JOIN cohort c ON c.id=t.user_id
        WHERE trans_type IN ('ORDER_PAY','SUBSCRIPTION') AND left(order_no,3)='wa_'
        GROUP BY user_id
      )
      SELECT to_char(day,'YYYY-MM-DD') AS day,count(*)::int AS registered,
        count(j.user_id)::int AS attempted,count(*) FILTER(WHERE j.settled>0)::int AS activated,
        coalesce(sum(j.attempts),0)::int AS jobs,coalesce(sum(j.settled),0)::int AS settled,
        coalesce(sum(j.released),0)::int AS released,coalesce(sum(s.grants),0)::int AS grants,
        coalesce(sum(s.orders),0)::int AS orders,count(s.user_id)::int AS buyers
      FROM cohort c LEFT JOIN jobs j ON j.user_id=c.id LEFT JOIN sales s ON s.user_id=c.id
      GROUP BY day ORDER BY day
    `);
    return summarize([...rows]);
  }
}
export const analyticsService = new AnalyticsService();
