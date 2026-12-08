import Link from "next/link";
import { CATEGORIES } from "@/lib/site";
import { formatDate, type Post } from "@/lib/posts";

/** 목록형: 왼쪽 글, 오른쪽 작은 썸네일 (모바일에서 많이 쓰는 한국형 리스트) */
export default function PostRow({ post }: { post: Post }) {
  const c = CATEGORIES[post.category];
  return (
    <li className="card">
      <Link href={`/posts/${post.slug}/`} className="flex gap-4 items-center py-5 no-underline" style={{ color: "var(--ink)", borderBottom: "1px solid var(--line)" }}>
        <div className="flex-1 min-w-0">
          <p className="tag" style={{ color: c.color }}>{c.name}</p>
          <h3 className="card-title text-[17px] font-bold leading-snug mt-1 clamp-2 transition-colors">{post.title}</h3>
          <p className="mt-1 text-[14px] leading-relaxed clamp-2 hidden sm:block" style={{ color: "var(--sub)" }}>{post.description}</p>
          <p className="text-[13px] mt-2" style={{ color: "var(--faint)" }}>{formatDate(post.date)}</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.cover} alt="" width={1200} height={630} loading="lazy" decoding="async" className="thumb shrink-0" style={{ width: 120, aspectRatio: "1200 / 630", objectFit: "cover" }} />
      </Link>
    </li>
  );
}
