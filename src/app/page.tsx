import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-6 py-16">
      <div className="w-full space-y-8 text-center">
        <p className="text-sm font-medium tracking-wider text-accent/80">
          PRISM · AI
        </p>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          내 <span className="text-accent">AI 활용력</span>을<br />
          비춰 봅니다
        </h1>
        <p className="text-base leading-relaxed text-ink/70 sm:text-lg">
          10분 안에 끝나는 익명·무료 AI 리터러시 진단.
          <br />
          판정이 아닌 <strong className="text-ink">다음 한 걸음</strong>을 알려드립니다.
        </p>

        <div className="grid grid-cols-3 gap-2 pt-2 text-xs text-ink/60 sm:grid-cols-6">
          <div className="rounded-xl border border-ink/10 bg-white px-2 py-3">이해</div>
          <div className="rounded-xl border border-ink/10 bg-white px-2 py-3">프롬프팅</div>
          <div className="rounded-xl border border-ink/10 bg-white px-2 py-3">검증</div>
          <div className="rounded-xl border border-ink/10 bg-white px-2 py-3">윤리</div>
          <div className="rounded-xl border border-ink/10 bg-white px-2 py-3">경험</div>
          <div className="rounded-xl border border-ink/10 bg-white px-2 py-3">학습</div>
        </div>

        <div className="flex flex-col items-center gap-3 pt-4">
          <Link
            href="/assess"
            className="w-full max-w-xs rounded-2xl bg-ink px-6 py-4 text-base font-medium text-paper shadow-sm transition hover:bg-ink/90"
          >
            진단 시작하기
          </Link>
          <p className="text-xs text-ink/50">
            로그인 없음 · 이메일 수집 없음 · 36문항 약 10분
          </p>
        </div>

        <p className="pt-6 text-xs leading-relaxed text-ink/50">
          PRISM-AI는 사람을 평가하지 않습니다.
          <br className="hidden sm:block" />
          지금의 출발점에서 <strong className="text-ink/70">한 걸음 더</strong> 나아갈 길을 함께 찾아요.
        </p>

        <div className="pt-10 text-xs text-ink/40">
          <Link href="/privacy" className="hover:text-ink/60">
            개인정보
          </Link>
          <span className="mx-2">·</span>
          <Link href="/terms" className="hover:text-ink/60">
            약관
          </Link>
          <span className="mx-2">·</span>
          <a
            href="https://github.com/"
            className="hover:text-ink/60"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </div>
    </main>
  );
}
