"use client";

import { cn } from "@/lib/utils";

interface LikertItemProps {
  code: string;
  text: string;
  value: number | null;
  scaleLabels: readonly string[];
  onChange: (value: number) => void;
  index?: number;
  total?: number;
}

export function LikertItem({
  code,
  text,
  value,
  scaleLabels,
  onChange,
  index,
  total,
}: LikertItemProps) {
  return (
    <fieldset className="rounded-2xl border border-ink/10 bg-white p-5 shadow-sm">
      <legend className="sr-only">{text}</legend>
      {index != null && total != null ? (
        <p className="text-xs font-medium text-ink/40">
          {index + 1} / {total}
        </p>
      ) : null}
      <p className="mt-1 text-base leading-relaxed text-ink sm:text-lg">{text}</p>

      <div
        className="mt-5 grid grid-cols-5 gap-2"
        role="radiogroup"
        aria-label={text}
      >
        {scaleLabels.map((label, idx) => {
          const v = idx + 1;
          const selected = value === v;
          return (
            <button
              key={v}
              id={`${code}-${v}`}
              type="button"
              role="radio"
              aria-checked={selected}
              aria-label={`${v}점: ${label}`}
              onClick={() => onChange(v)}
              className={cn(
                "flex flex-col items-center justify-center rounded-xl border px-2 py-3 text-xs transition",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                selected
                  ? "border-accent bg-accent text-paper shadow-sm"
                  : "border-ink/15 bg-paper text-ink/70 hover:border-ink/40",
              )}
            >
              <span className="text-lg font-semibold">{v}</span>
              <span className="mt-1 hidden leading-tight sm:block">{label}</span>
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
