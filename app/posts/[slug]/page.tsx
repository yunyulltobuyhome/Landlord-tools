import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import Calculator from "@/components/calc/Calculator";
import Engagement from "@/components/Engagement";
import { formatDate, getAllPosts, getPost, getRelated } from "@/lib/posts";
import { CATEGORIES, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  return {
    title: { absolute: p.title },
    description: p.description,
    keywords: p.tags,
    alternates: { canonical: `/posts/${p.slug}/` },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.description,
      url: `/posts/${p.slug}/`,
      publishedTime: p.date,
      modifiedTime: p.updated,
      section: CATEGORIES[p.category].name,
      tags: p.tags,
      images: [{ url: p.cover, width: 1200, height: 630, alt: p.coverAlt }],
    },
    twitter: { card: "summary_large_image", images: [p.cover] },
  };
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p) notFound();
  const c = CATEGORIES[p.category];
  const url = `${SITE_URL}/posts/${p.slug}/`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: p.title,
      description: p.description,
      image: `${SITE_URL}${p.cover}`,
      datePublished: p.date,
      dateModified: p.updated,
      inLanguage: "ko-KR",
      keywords: p.tags.join(", "),
      articleSection: c.name,
      wordCount: p.chars,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: c.name, item: `${SITE_URL}/category/${p.category}/` },
        { "@type": "ListItem", position: 3, name: p.title, item: url },
      ],
    },
  ];
  const related = getRelated(p);
  return (
    <>
      <article className="narrow pt-10">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <nav aria-label="경로" className="text-[14px] font-semibold">
          <Link href={`/category/${p.category}/`} className="no-underline hover:underline" style={{ color: c.color }}>{c.name}</Link>
        </nav>
        <h1 className="text-[26px] md:text-[34px] font-extrabold leading-[1.35] mt-2">{p.title}</h1>
        <p className="mt-4 text-[14px]" style={{ color: "var(--faint)" }}>{formatDate(p.date)}{p.updated !== p.date ? ` · ${formatDate(p.updated)} 수정` : ""} · 읽는 데 약 {p.minutes}분</p>

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.cover} alt={p.coverAlt} width={1200} height={630} fetchPriority="high" className="w-full h-auto mt-8" style={{ borderRadius: "var(--radius)", background: "var(--soft)" }} />

        {p.summary && (
          <div className="mt-8 box" style={{ background: "var(--accent-soft)" }}>
            <p className="font-bold text-[14px]" style={{ color: "var(--accent)" }}>핵심 요약</p>
            <p className="mt-1.5 text-[16px] leading-relaxed" style={{ color: "var(--ink)" }}>{p.summary}</p>
          </div>
        )}

        {p.toc.length > 2 && (
          <nav aria-label="목차" className="mt-4 box text-[15px]">
            <p className="font-bold mb-2" style={{ color: "var(--ink)" }}>목차</p>
            <ol className="space-y-1.5">
              {p.toc.map((t, i) => (
                <li key={t.id} className="flex gap-2">
                  <span className="shrink-0 tabular-nums" style={{ color: "var(--faint)" }}>{i + 1}</span>
                  <a href={`#${t.id}`} className="no-underline hover:underline" style={{ color: "var(--text)" }}>{t.text}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="mt-10">
          {p.segments.map((s, i) =>
            s.calc ? <Calculator key={i} name={s.calc} /> : <div key={i} className="prose" dangerouslySetInnerHTML={{ __html: s.html! }} />,
          )}
        </div>

        {p.sources.length > 0 && (
          <section className="mt-14 box" aria-label="참고 자료">
            <h2 className="text-[17px] font-bold">참고 자료</h2>
            <p className="mt-2 text-sm" style={{ color: "var(--sub)" }}>
              제도와 수치는 바뀔 수 있으니 아래 공식 사이트에서 최신 내용을 확인하세요.
            </p>
            <ul className="mt-3 space-y-1.5 text-[15px]">
              {p.sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color: "var(--accent)" }}>{s.name} ↗</a>
                </li>
              ))}
            </ul>
          </section>
        )}

        <p className="mt-6 text-[14px]" style={{ color: "var(--faint)" }}>
          {formatDate(p.updated)} 기준으로 작성했습니다. 틀린 내용을 발견하면 <Link href="/contact/" className="underline">문의 페이지</Link>로 알려주세요.
        </p>

        {(p.category === "money" || p.category === "policy") && (
          <p className="mt-10 p-4 text-sm leading-relaxed" style={{ background: "var(--surface)", borderRadius: 12, color: "var(--sub)" }}>
            이 글은 일반적인 정보 제공용이며 특정 금융상품의 가입이나 투자를 권유하지 않습니다. 세율·한도·금리 등은 해마다 바뀔 수 있으니 결정 전에 국세청, 금융감독원 등 공식 자료와 가입 기관의 최신 안내를 꼭 확인하세요.
          </p>
        )}
        {p.category === "life" && p.tags.includes("계약") && (
          <p className="mt-10 p-4 text-sm leading-relaxed" style={{ background: "var(--surface)", borderRadius: 12, color: "var(--sub)" }}>
            계약과 권리관계는 개별 사정에 따라 결과가 달라집니다. 이 글은 법률 자문이 아니므로 큰 금액이 걸린 계약은 공인중개사, 법무사, 변호사 또는 대한법률구조공단 같은 공식 창구에서 확인하세요.
          </p>
        )}
        <Engagement slug={p.slug} />
      </article>

      <section className="wrap mt-20">
        <h2 className="text-[22px] font-extrabold mb-6">같이 읽으면 좋은 글</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {related.map((r) => <PostCard key={r.slug} post={r} />)}
        </div>
      </section>
    </>
  );
}
