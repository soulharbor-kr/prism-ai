"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { LikertItem } from "@/components/LikertItem";
import { cn } from "@/lib/utils";

interface ItemDTO {
  code: string;
  text: string;
  domain: string;
}

interface Props {
  items: readonly ItemDTO[];
  scaleLabels: readonly string[];
}

export function AssessForm({ items, scaleLabels }: Props) {
  const router = useRouter();
  const [responses, setResponses] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const answered = Object.keys(responses).length;
  const total = items.length;
  const progress = useMemo(
    () => Math.round((answered / total) * 100),
    [answered, total],
  );
  const allAnswered = answered === total;
  const firstUnanswered = items.findIndex((i) => responses[i.code] == null);

  function setValue(code: string, v: number) {
    setResponses((prev) => ({ ...prev, [code]: v }));
  }

  async function onSubmit() {
    if (!allAnswered || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/assess", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ responses }),
      });
      if (!res.ok) {
        throw new Error(String(res.status));
      }
      const { id, token } = (await res.json()) as { id: string; token: string };
      router.push(`/result/${id}?t=${encodeURIComponent(token)}`);
    } catch {
      setError("결과를 저장하지 못했어요. 네트워크를 확인하고 다시 시도해 주세요.");
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="sticky top-0 z-10 -mx-5 mb-6 bg-paper/90 px-5 py-3 backdrop-blur">
        <div className="flex items-center justify-between text-xs text-ink/60">
          <span>
            {answered} / {total} 문항
          </span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
          <div
            className="h-full rounded-full bg-accent transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <ol className="space-y-4">
        {items.map((item, i) => (
          <li key={item.code}>
            <LikertItem
              code={item.code}
              text={item.text}
              value={responses[item.code] ?? null}
              scaleLabels={scaleLabels}
              onChange={(v) => setValue(item.code, v)}
              index={i}
              total={total}
            />
          </li>
        ))}
      </ol>

      <div className="sticky bottom-0 -mx-5 mt-8 bg-paper/95 px-5 py-4 backdrop-blur">
        {!allAnswered && firstUnanswered >= 0 ? (
          <a
            href={`#${items[firstUnanswered].code}-1`}
            className="block w-full rounded-2xl border border-ink/20 bg-white px-6 py-3 text-center text-sm text-ink/70 hover:border-ink/40"
          >
            아직 {total - answered}개 남았어요 — 다음 미응답 문항으로
          </a>
        ) : (
          <>
            <button
              type="button"
              disabled={!allAnswered || submitting}
              onClick={onSubmit}
              className={cn(
                "w-full rounded-2xl px-6 py-4 text-base font-medium shadow-sm transition",
                allAnswered && !submitting
                  ? "bg-ink text-paper hover:bg-ink/90"
                  : "bg-ink/20 text-paper/70",
              )}
            >
              {submitting ? "결과 만드는 중…" : "결과 보기"}
            </button>
            {error ? (
              <p className="mt-2 text-center text-xs text-red-600">{error}</p>
            ) : null}
          </>
        )}
      </div>
    </>
  );
}
