import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { serverEnv } from "@/lib/env";
import { hashIp, hashUserAgent } from "@/lib/hash";
import { supabaseService } from "@/lib/supabase/server";
import { signResultToken } from "@/lib/jwt";
import {
  scoreAiLiteracy,
  AI_ITEMS,
} from "@/lib/scoring/ai-literacy";
import { assignPersona } from "@/lib/scoring/personas";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const ResponsesSchema = z.record(z.string().min(1), z.number().int().min(1).max(5));

const BodySchema = z.object({
  responses: ResponsesSchema,
});

const VALID_CODES = new Set(AI_ITEMS.map((i) => i.code));

function getClientIp(req: NextRequest): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  return "unknown";
}

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_json" }, { status: 400 });
  }

  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid_payload", issues: parsed.error.issues },
      { status: 400 },
    );
  }

  const { responses } = parsed.data;

  for (const code of Object.keys(responses)) {
    if (!VALID_CODES.has(code)) {
      return NextResponse.json(
        { error: "unknown_item", code },
        { status: 400 },
      );
    }
  }

  if (Object.keys(responses).length < AI_ITEMS.length) {
    return NextResponse.json(
      {
        error: "incomplete",
        expected: AI_ITEMS.length,
        got: Object.keys(responses).length,
      },
      { status: 400 },
    );
  }

  const scores = scoreAiLiteracy(responses);
  const persona = assignPersona(scores);

  const env = serverEnv();
  const ipHash = hashIp(getClientIp(req), env.IP_HASH_SALT);
  const ua = req.headers.get("user-agent") ?? "";
  const uaHash = ua ? hashUserAgent(ua, env.IP_HASH_SALT) : null;

  const supa = supabaseService();
  const { data, error } = await supa
    .from("assessments")
    .insert({
      responses,
      scores,
      persona,
      ip_hash: ipHash,
      user_agent_hash: uaHash,
    })
    .select("id")
    .single();

  if (error || !data) {
    console.error("supabase_insert_failed", error);
    return NextResponse.json({ error: "store_failed" }, { status: 500 });
  }

  const token = await signResultToken(data.id);

  return NextResponse.json({ id: data.id, token });
}
