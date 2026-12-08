import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE } from "@/lib/site";

export default function Footer() {
  const l = "no-underline hover:underline";
  return (
    <footer className="mt-24" style={{ background: "var(--surface)", color: "var(--sub)" }}>
      <div className="wrap py-12 text-[14px] leading-7">
        <p className="font-extrabold text-[16px]" style={{ color: "var(--ink)" }}>{SITE_NAME}</p>
        <p>{SITE_TAGLINE}</p>
        <p className="mt-5 flex flex-wrap gap-x-5 gap-y-1 font-medium" style={{ color: "var(--text)" }}>
          <Link className={l} href="/about/">소개</Link>
          <Link className={l} href="/contact/">문의</Link>
          <Link className={l} href="/privacy/">개인정보처리방침</Link>
          <Link className={l} href="/disclaimer/">이용 안내·면책</Link>
          <a className={l} href="/feed.xml">RSS</a>
        </p>
        <p className="mt-5 text-[13px]" style={{ color: "var(--faint)" }}>© {new Date().getFullYear()} {SITE_NAME}. 이 블로그의 글은 일반적인 정보 제공을 목적으로 하며 투자·법률·세무 자문이 아닙니다.</p>
      </div>
    </footer>
  );
}
