import Link from "next/link";
import PostCard from "@/components/PostCard";
import PostRow from "@/components/PostRow";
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
        <h1 className="text-[28px] md:text-[36px] font-extrabold leading-[1.3]">{SITE_TAGLINE}</h1>
        <p className="mt-3 text-[16px] md:text-[17px]" style={{ color: "var(--sub)" }}>
          월급을 어디에 나눠 쓸지, 컴퓨터가 느릴 때 뭘 먼저 볼지, 이사 전에 뭘 확인할지. 막연한 조언 대신 숫자와 순서로 정리합니다.
        </p>
        <nav aria-label="카테고리 바로가기" className="mt-6 flex flex-wrap gap-2">
          {(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => (
            <Link key={k} href={`/category/${k}/`} className="chip no-underline">{CATEGORIES[k].name}</Link>
          ))}
        </nav>
      </section>

      <section className="mt-12 grid lg:grid-cols-[1.4fr_1fr] gap-10" aria-label="주요 글">
        <PostCard post={posts[0]} large />
        <ul className="lg:-mt-5">
          {posts.slice(1, 5).map((p) => <PostRow key={p.slug} post={p} />)}
        </ul>
      </section>

      {(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => {
        const list = posts.filter((p) => p.category === k);
        return (
          <section key={k} className="mt-20">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h2 className="text-[22px] font-extrabold">{CATEGORIES[k].name}</h2>
                <p className="text-[15px] mt-1" style={{ color: "var(--sub)" }}>{CATEGORIES[k].desc}</p>
              </div>
              <Link href={`/category/${k}/`} className="shrink-0 text-[14px] font-semibold no-underline px-3 py-1.5 rounded-lg hover:bg-[#f2f4f6]" style={{ color: "var(--sub)" }}>
                전체 {list.length}편 ›
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {list.slice(0, 3).map((p) => <PostCard key={p.slug} post={p} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
