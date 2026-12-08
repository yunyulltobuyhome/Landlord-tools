import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { pageMeta } from "@/lib/meta";
import Link from "next/link";
import { CATEGORIES, SITE_NAME, SITE_URL, type CategoryKey } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((cat) => ({ cat }));
}

export function generateMetadata({ params }: { params: { cat: string } }): Metadata {
  const c = CATEGORIES[params.cat as CategoryKey];
  if (!c) return {};
  return pageMeta({ title: `${c.name} 글 모음`, description: c.long, path: `/category/${params.cat}/` });
}

export default function CategoryPage({ params }: { params: { cat: string } }) {
  const c = CATEGORIES[params.cat as CategoryKey];
  if (!c) notFound();
  const posts = getAllPosts().filter((p) => p.category === params.cat);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${c.name} 글 모음`,
      description: c.long,
      url: `${SITE_URL}/category/${params.cat}/`,
      inLanguage: "ko-KR",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
      mainEntity: {
        "@type": "ItemList",
        itemListElement: posts.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/posts/${p.slug}/`,
          name: p.title,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: c.name, item: `${SITE_URL}/category/${params.cat}/` },
      ],
    },
  ];
  return (
    <div className="wrap pt-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav aria-label="카테고리" className="flex flex-wrap gap-2">
        {(Object.keys(CATEGORIES) as CategoryKey[]).map((k) => (
          <Link key={k} href={`/category/${k}/`} className="chip no-underline" aria-current={k === params.cat ? "page" : undefined}>{CATEGORIES[k].name}</Link>
        ))}
      </nav>
      <h1 className="text-[28px] md:text-[34px] font-extrabold mt-8">{c.name} 글 모음</h1>
      <p className="mt-3 max-w-2xl text-[16px]" style={{ color: "var(--sub)" }}>{c.long}</p>
      <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </div>
  );
}
