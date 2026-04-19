"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AiRadar } from "@/components/AiRadar";
import { overallScore } from "@/lib/scoring/ai-literacy";
import {
  AI_DOMAINS,
  AI_DOMAIN_LABELS,
  type AiDomain,
  type AiScores,
} from "@/lib/scoring/types";
import {
  PERSONAS,
  nextStepFor,
  type Persona,
  type PersonaId,
} from "@/lib/scoring/personas";

const DOMAIN_COLORS: Record<AiDomain, string> = {
  U: "bg-prism-u",
  P: "bg-prism-p",
  V: "bg-prism-v",
  E: "bg-prism-e",
  X: "bg-prism-x",
  L: "bg-prism-l",
};

interface RemoteResult {
  id: string;
  createdAt: string;
  scores: AiScores;
  persona: PersonaId;
}

export function RemoteResultView({ id, token }: { id: string; token: string }) {
  const [state, setState] = useState<
    | { status: "loading" }
    | { status: "ok"; result: RemoteResult }
    | { status: "error"; message: string }
  >({ status: "loading" });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!token) {
      setState({ status: "error", message: "토큰이 없어 결과를 열 수 없어요." });
      return;
    }
    const ctrl = new AbortController();
    (async () => {
      try {
        const res = await fetch(
          `/api/result/${encodeURIComponent(id)}?t=${encodeURIComponent(token)}`,
          { signal: ctrl.signal },
        );
        if (res.status === 404) {
          setState({ status: "error", message: "결과를 찾을 수 없어요. 7일이 지나 자동 삭제되었을 수 있습니다." });
          return;
        }
        if (res.status === 401) {
          setState({ status: "error", message: "결과 링크가 유효하지 않거나 만료되었어요." });
          return;
        }
        if (!res.ok) {
          setState({ status: "error", message: "결과를 불러오지 못했어요." });
          return;
        }
        const json = (await res.json()) as RemoteResult;
        setState({ status: "ok", result: json });
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
        setState({ status: "error", message: "네트워크 오류입니다." });
      }
    })();
    return () => ctrl.abort();
  }, [id, token]);

  const persona: Persona | null =
    state.status === "ok" ? PERSONAS[state.result.persona] : null;
  const scores = state.status === "ok" ? state.result.scores : null;
  const overall = useMemo(() => (scores ? overallScore(scores) : 0), [scores]);

  if (state.status === "loading") {
    return <p className="py-20 text-center text-sm text-ink/50">결과 불러오는 중…</p>;
  }

  if (state.status === "error") {
    return (
      <div className="space-y-6 py-16 text-center">
        <p className="text-base text-ink/70">{state.message}</p>
        <Link
          href="/assess"
          className="inline-block rounded-2xl bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-ink/90"
        >
          다시 진단하기
        </Link>
      </div>
    );
  }

  if (!persona || !scores) return null;

  async function copyShareLink() {
    const url = `${location.origin}/result/${id}?t=${encodeURIComponent(token)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  }

  return (
    <div className="space-y-10">
      <header className="text-center">
        <p className="text-xs font-medium tracking-wider text-accent/80">
          PRISM · AI 결과
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
          {persona.name}
        </h1>
        <p className="mt-3 text-base text-ink/70">{persona.tagline}</p>
        <p className="mt-1 text-xs text-ink/40">전체 평균 {overall}점</p>
      </header>

      <section className="rounded-3xl border border-ink/10 bg-white p-6">
        <AiRadar scores={scores} />
      </section>

      <section className="rounded-3xl border border-ink/10 bg-white p-6 space-y-4">
        <h2 className="text-lg font-semibold">당신의 강점</h2>
        <p className="leading-relaxed text-ink/80">{persona.strength}</p>
        <h2 className="pt-2 text-lg font-semibold">다음 한 걸음</h2>
        <p className="leading-relaxed text-ink/80">{persona.nextStep}</p>
        <p className="border-t border-ink/10 pt-4 text-sm leading-relaxed text-accent">
          {persona.cheer}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">축별 점수와 다음 한 걸음</h2>
        <ul className="space-y-3">
          {AI_DOMAINS.map((d) => {
            const score = scores[d];
            const tip = nextStepFor(d, score);
            return (
              <li
                key={d}
                className="rounded-2xl border border-ink/10 bg-white p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-sm font-medium">
                    <span
                      className={`h-2.5 w-2.5 rounded-full ${DOMAIN_COLORS[d]}`}
                    />
                    {AI_DOMAIN_LABELS[d]}
                  </span>
                  <span className="text-sm tabular-nums text-ink/60">
                    {Math.round(score)}
                  </span>
                </div>
                <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
                  <div
                    className={`h-full rounded-full ${DOMAIN_COLORS[d]}`}
                    style={{
                      width: `${Math.max(0, Math.min(100, score))}%`,
                    }}
                  />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">
                  {tip}
                </p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="flex flex-col gap-3 print:hidden">
        <button
          type="button"
          onClick={copyShareLink}
          className="w-full rounded-2xl bg-ink px-6 py-3 text-sm font-medium text-paper hover:bg-ink/90"
        >
          {copied ? "복사됨!" : "결과 링크 복사"}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="w-full rounded-2xl border border-ink/20 bg-white px-6 py-3 text-sm font-medium text-ink hover:border-ink/40"
        >
          PDF로 저장 / 인쇄
        </button>
        <p className="text-center text-xs leading-relaxed text-ink/40">
          이 결과는 7일 후 자동 삭제됩니다. 링크를 안전하게 보관해 주세요.
        </p>
      </section>
    </div>
  );
}
