/**
 * Disabled temporary test endpoint.
 * Previously allowed unauthenticated GET requests to grant arbitrary credits.
 */

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { error: "Not found" },
    { status: 404 }
  );
}
