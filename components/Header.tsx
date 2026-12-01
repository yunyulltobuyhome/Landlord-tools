import Link from "next/link";
import { CATEGORIES, SITE_NAME } from "@/lib/site";

export default function Header() {
  return (
    <header style={{ borderBottom: "1px solid var(--line)" }}>
      <div className="wrap flex items-center justify-between gap-4 py-4 flex-wrap">
        <Link href="/" className="text-xl font-bold tracking-tight no-underline" style={{ color: "var(--ink)" }}>
          {SITE_NAME}
        </Link>
        <nav aria-label="카테고리" className="flex gap-5 text-[15px] font-medium">
          {Object.entries(CATEGORIES).map(([key, c]) => (
            <Link key={key} href={`/category/${key}/`} className="no-underline hover:underline" style={{ color: "var(--ink)" }}>
              {c.name}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
