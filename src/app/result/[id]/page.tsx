import { RemoteResultView } from "./RemoteResultView";

export const metadata = {
  title: "결과 — PRISM-AI",
};

export default async function ResultByIdPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ t?: string }>;
}) {
  const { id } = await params;
  const { t } = await searchParams;
  return (
    <main className="mx-auto max-w-2xl px-5 py-10">
      <RemoteResultView id={id} token={t ?? ""} />
    </main>
  );
}
