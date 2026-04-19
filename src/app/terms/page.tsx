import Link from "next/link";

export const metadata = { title: "약관 — PRISM-AI" };

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <Link href="/" className="text-xs text-ink/50 hover:text-ink/70">
        ← PRISM-AI
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">이용약관</h1>
      <p className="mt-2 text-xs text-ink/50">최종 갱신: 2026-04-19</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/80">
        <section>
          <h2 className="text-base font-semibold text-ink">서비스 성격</h2>
          <p className="mt-2">
            PRISM-AI는 비영리·오픈소스 AI 리터러시 자기 진단 도구입니다.
            결과는 의학적·심리학적·법적 진단이 아니며, 자기 성찰과 학습 가이드
            목적으로만 제공됩니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink">결과 해석</h2>
          <p className="mt-2">
            모든 결과는 "현재 시점의 출발점"을 보여주는 참고 자료입니다.
            점수가 낮은 영역도 "성장 가능성이 큰 영역"으로 해석되도록 설계되어
            있으며, 우열·자격을 판정하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink">라이선스</h2>
          <p className="mt-2">
            소스 코드는 MIT 라이선스로 공개됩니다. 누구나 자유롭게 학습·수정·재배포할 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink">책임의 한계</h2>
          <p className="mt-2">
            본 서비스 사용으로 발생한 어떤 결정·결과에 대해서도 운영자는
            책임지지 않습니다. AI 활용은 사용자 본인의 판단과 책임 하에 이루어져야 합니다.
          </p>
        </section>
      </div>
    </main>
  );
}
