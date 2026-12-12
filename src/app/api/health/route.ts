import { NextResponse } from 'next/server';

export async function GET() {
  const health = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
    checks: {
      betterAuthSecret: !!process.env.BETTER_AUTH_SECRET,
      googleClientId: !!process.env.GOOGLE_CLIENT_ID,
      googleClientSecret: !!process.env.GOOGLE_CLIENT_SECRET,
      appUrl: process.env.NEXT_PUBLIC_APP_URL,
      databaseUrl: !!process.env.DATABASE_URL || !!process.env.POSTGRES_URL,
    },
  };

  // Add masked values for debugging (be careful not to expose secrets)
  const masked = {
    ...health,
    checks: {
      ...health.checks,
      googleClientId: process.env.GOOGLE_CLIENT_ID
        ? `${process.env.GOOGLE_CLIENT_ID.substring(0, 10)}...`
        : 'NOT SET',
      appUrl: process.env.NEXT_PUBLIC_APP_URL || 'NOT SET',
    },
  };

  return NextResponse.json(masked);
}
