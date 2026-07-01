import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    publicSiteName: process.env.NEXT_PUBLIC_SITE_NAME ?? null,
    hasDatabaseUrl: Boolean(process.env.DATABASE_URL),
    hasAuthSecret: Boolean(process.env.AUTH_SECRET),
    note: "Server-only env vars (DATABASE_URL, AUTH_SECRET) are never sent to the client bundle.",
  });
}
