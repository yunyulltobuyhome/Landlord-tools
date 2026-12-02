import Link from "next/link";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { CATEGORIES, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL, type CategoryKey } from "@/lib/site";

export default function Home() {
  const posts = getAllPosts();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "ko-KR",
    description: SITE_DESCRIPTION,
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.png` },
  };
  return (
    <div className="wrap pt-14">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="max-w-2xl">
        <h1 className="text-3xl md:text-4xl font-bold leading-tight tracking-tight">{SITE_TAGLINE}</h1>
        <p className="mt-4 text-[17px]" style={{ color: "var(--sub)" }}>
          월급을 어디에 나눠 쓸지, 컴퓨터가 느릴 때 뭘 먼저 볼지, 이사 전에 뭘 확인할지. 막연한 조언 대신 숫자와 순서로 정리합니다.
        </p>
      </section>

      <section className="mt-12 grid sm:grid-cols-3 gap-8" style={{ borderTop: "1px solid var(--line)", paddingTop: 28 }}>
        {(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => (
          <div key={k}>
            <h2 className="font-bold" style={{ color: CATEGORIES[k].color }}>
              <Link href={`/category/${k}/`} className="no-underline hover:underline">{CATEGORIES[k].name}</Link>
            </h2>
            <p className="text-[15px] mt-1" style={{ color: "var(--sub)" }}>{CATEGORIES[k].desc}</p>
          </div>
        ))}
      </section>

      <section className="mt-14">
        <h2 className="text-xl font-bold mb-6">최근 글</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {posts.slice(0, 6).map((p) => <PostCard key={p.slug} post={p} />)}
        </div>
      </section>

      {(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => {
        const list = posts.filter((p) => p.category === k);
        return (
          <section key={k} className="mt-20">
            <div className="flex items-baseline justify-between mb-6" style={{ borderBottom: "1px solid var(--line)", paddingBottom: 10 }}>
              <h2 className="text-xl font-bold" style={{ color: CATEGORIES[k].color }}>{CATEGORIES[k].name}</h2>
              <Link href={`/category/${k}/`} className="text-sm font-medium no-underline hover:underline" style={{ color: "var(--sub)" }}>
                전체 {list.length}편 보기 ›
              </Link>
            </div>
            <ul className="grid md:grid-cols-2 gap-x-10 gap-y-3 text-[16px]">
              {list.map((p) => (
                <li key={p.slug}><Link href={`/posts/${p.slug}/`} className="hover:underline">{p.title}</Link></li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
