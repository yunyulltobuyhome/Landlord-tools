import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostCard from "@/components/PostCard";
import { getAllPosts } from "@/lib/posts";
import { CATEGORIES, type CategoryKey } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(CATEGORIES).map((cat) => ({ cat }));
}

export function generateMetadata({ params }: { params: { cat: string } }): Metadata {
  const c = CATEGORIES[params.cat as CategoryKey];
  if (!c) return {};
  return {
    title: `${c.name} 글 모음`,
    description: c.desc,
    alternates: { canonical: `/category/${params.cat}/` },
  };
}

export default function CategoryPage({ params }: { params: { cat: string } }) {
  const c = CATEGORIES[params.cat as CategoryKey];
  if (!c) notFound();
  const posts = getAllPosts().filter((p) => p.category === params.cat);
  return (
    <div className="wrap pt-14">
      <h1 className="text-3xl font-bold" style={{ color: c.color }}>{c.name}</h1>
      <p className="mt-3 max-w-xl" style={{ color: "var(--sub)" }}>{c.desc}</p>
      <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {posts.map((p) => <PostCard key={p.slug} post={p} />)}
      </div>
    </div>
  );
}
