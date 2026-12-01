import Link from "next/link";
import { CATEGORIES } from "@/lib/site";
import { formatDate, type Post } from "@/lib/posts";

export default function PostCard({ post }: { post: Post }) {
  const c = CATEGORIES[post.category];
  return (
    <article>
      <Link href={`/posts/${post.slug}/`} className="block no-underline group" style={{ color: "var(--ink)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={post.cover}
          alt={post.coverAlt}
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          className="w-full h-auto"
          style={{ border: "1px solid var(--line)", borderRadius: 6 }}
        />
        <p className="tag mt-3" style={{ color: c.color }}>{c.name}</p>
        <h3 className="text-lg font-bold leading-snug mt-1 group-hover:underline" style={{ textUnderlineOffset: 3 }}>{post.title}</h3>
        <p className="text-[15px] mt-2 leading-relaxed" style={{ color: "var(--sub)" }}>{post.description}</p>
        <p className="text-[13px] mt-2" style={{ color: "var(--sub)" }}>{formatDate(post.date)} · {post.minutes}분</p>
      </Link>
    </article>
  );
}
