import { NextResponse, type NextRequest } from "next/server";
import { supabaseService } from "@/lib/supabase/server";
import { verifyResultToken } from "@/lib/jwt";
import { AiScoresSchema } from "@/lib/scoring/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const token = req.nextUrl.searchParams.get("t");
  if (!token) {
    return NextResponse.json({ error: "missing_token" }, { status: 401 });
  }

  try {
    await verifyResultToken(token, id);
  } catch {
    return NextResponse.json({ error: "invalid_token" }, { status: 401 });
  }

  const supa = supabaseService();
  const { data, error } = await supa
    .from("assessments")
    .select("id, created_at, scores, persona")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    console.error("supabase_select_failed", error);
    return NextResponse.json({ error: "fetch_failed" }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: "not_found" }, { status: 404 });
  }

  const scores = AiScoresSchema.safeParse(data.scores);
  if (!scores.success) {
    return NextResponse.json({ error: "malformed_record" }, { status: 500 });
  }

  return NextResponse.json({
    id: data.id,
    createdAt: data.created_at,
    scores: scores.data,
    persona: data.persona,
  });
}
