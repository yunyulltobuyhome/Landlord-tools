import Link from "next/link";
import { CATEGORIES, SITE_NAME } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-20" style={{ background: "rgba(255,255,255,.92)", backdropFilter: "saturate(180%) blur(12px)", WebkitBackdropFilter: "saturate(180%) blur(12px)", borderBottom: "1px solid var(--line)" }}>
      <div className="wrap flex items-center justify-between gap-3 h-[60px]">
        <Link href="/" className="flex items-center gap-2 no-underline" style={{ color: "var(--ink)" }}>
          <span className="inline-flex items-center justify-center w-7 h-7 text-[15px] font-extrabold text-white" style={{ background: "var(--ink)", borderRadius: 8 }}>생</span>
          <span className="text-[18px] font-extrabold tracking-tight">{SITE_NAME}</span>
        </Link>
        <nav aria-label="카테고리" className="flex gap-0.5 sm:gap-1 text-[14px] sm:text-[15px] font-semibold overflow-x-auto">
          {Object.entries(CATEGORIES).map(([key, c]) => (
            <Link key={key} href={`/category/${key}/`} className="px-2 sm:px-3 py-2 rounded-lg no-underline whitespace-nowrap hover:bg-[#f2f4f6]" style={{ color: "var(--text)" }}>
              <span className="sm:hidden">{c.short}</span>
              <span className="hidden sm:inline">{c.name}</span>
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
