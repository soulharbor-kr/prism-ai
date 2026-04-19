import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PRISM-AI — 내 AI 활용력을 비추는 프리즘",
  description:
    "익명·무료·오픈소스 AI 리터러시 진단. 6개 차원으로 AI 활용 페르소나와 다음 성장 한 걸음을 알려드려요.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-paper text-ink antialiased">{children}</body>
    </html>
  );
}
