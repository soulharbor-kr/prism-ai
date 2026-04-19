import Link from "next/link";

export const metadata = { title: "개인정보 — PRISM-AI" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-5 py-12">
      <Link href="/" className="text-xs text-ink/50 hover:text-ink/70">
        ← PRISM-AI
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">개인정보 처리방침</h1>
      <p className="mt-2 text-xs text-ink/50">최종 갱신: 2026-04-19</p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-ink/80">
        <section>
          <h2 className="text-base font-semibold text-ink">수집하지 않는 정보</h2>
          <p className="mt-2">
            PRISM-AI는 로그인·이메일·이름·전화번호 등 어떤 식별 정보도
            수집하지 않습니다. 광고·추적 SDK도 사용하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink">저장되는 정보</h2>
          <p className="mt-2">
            진단 응답·점수·페르소나는 결과 공유 링크 제공을 위해 서버에 저장됩니다.
            IP 주소와 User-Agent는 즉시 SHA-256으로 해싱되어, 원본은 저장되지 않습니다.
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            <li>저장 기간: <strong>생성 후 7일</strong> (이후 자동 삭제)</li>
            <li>접근 방법: 결과 URL에 포함된 JWT 토큰이 있는 사람만 조회 가능</li>
            <li>DB 수준 보호: Supabase RLS(Row-Level Security)로 익명 조회 차단</li>
          </ul>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink">결과 링크 공유의 의미</h2>
          <p className="mt-2">
            "결과 링크 복사" 버튼으로 생성되는 URL에는 JWT 토큰이 포함됩니다.
            이 링크를 받은 사람은 누구든 결과를 열람할 수 있으니 신중히 공유해 주세요.
          </p>
        </section>

        <section>
          <h2 className="text-base font-semibold text-ink">문의</h2>
          <p className="mt-2">
            개인정보 관련 문의는 GitHub 이슈로 남겨 주세요.
          </p>
        </section>
      </div>
    </main>
  );
}
