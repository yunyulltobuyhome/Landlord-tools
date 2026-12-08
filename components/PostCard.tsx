import Link from "next/link";
import { CATEGORIES } from "@/lib/site";
import { formatDate, type Post } from "@/lib/posts";

export default function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  const c = CATEGORIES[post.category];
  return (
    <article className="card">
      <Link href={`/posts/${post.slug}/`} className="block no-underline" style={{ color: "var(--ink)" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt={post.coverAlt} width={1200} height={630} loading="lazy" decoding="async" className="thumb" />
        <p className="tag mt-4" style={{ color: c.color }}>{c.name}</p>
        <h3 className={`card-title font-bold leading-snug mt-1 transition-colors ${large ? "text-[22px] md:text-[26px]" : "text-[18px]"}`}>{post.title}</h3>
        <p className={`mt-2 leading-relaxed clamp-2 ${large ? "text-[16px]" : "text-[15px]"}`} style={{ color: "var(--sub)" }}>{post.description}</p>
        <p className="text-[13px] mt-3" style={{ color: "var(--faint)" }}>{formatDate(post.date)} · {post.minutes}분</p>
      </Link>
    </article>
  );
}
