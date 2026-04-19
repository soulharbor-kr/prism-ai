import { AssessForm } from "./AssessForm";
import { AI_ITEMS, AI_META } from "@/lib/scoring/ai-literacy";

export const metadata = {
  title: "AI 리터러시 진단 — PRISM-AI",
};

export default function AssessPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <header className="mb-8 text-center">
        <p className="text-xs font-medium tracking-wider text-accent/80">
          PRISM · AI
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
          내 AI 활용력 진단
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/60">
          평소의 나를 떠올리며 솔직하게 답해 주세요. 정답·오답은 없습니다.
        </p>
      </header>

      <AssessForm
        items={AI_ITEMS.map((i) => ({
          code: i.code,
          text: i.text,
          domain: i.domain,
        }))}
        scaleLabels={AI_META.scaleLabels}
      />
    </main>
  );
}
