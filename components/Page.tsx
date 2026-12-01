export default function Page({ title, updated, children }: { title: string; updated?: string; children: React.ReactNode }) {
  return (
    <div className="narrow pt-14">
      <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
      {updated && <p className="mt-2 text-sm" style={{ color: "var(--sub)" }}>최종 수정: {updated}</p>}
      <div className="prose mt-8">{children}</div>
    </div>
  );
}
