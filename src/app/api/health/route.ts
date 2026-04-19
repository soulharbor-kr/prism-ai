import { NextResponse } from "next/server";
import { serverEnv } from "@/lib/env";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Railway healthcheck. env만 검증 (DB 핑은 비용·장애 지연 우려). */
export async function GET() {
  const checks = {
    env: false as boolean | string,
    timestamp: new Date().toISOString(),
  };
  try {
    serverEnv();
    checks.env = true;
  } catch (e) {
    checks.env = e instanceof Error ? e.message : "invalid";
  }
  const ok = checks.env === true;
  return NextResponse.json({ ok, checks }, { status: ok ? 200 : 503 });
}
