import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/posts";
import { CATEGORIES, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts();
  const latest = posts[0]?.date;
  return [
    { url: `${SITE_URL}/`, lastModified: latest },
    ...Object.keys(CATEGORIES).map((k) => ({
      url: `${SITE_URL}/category/${k}/`,
      lastModified: posts.filter((p) => p.category === k)[0]?.date,
    })),
    ...posts.map((p) => ({ url: `${SITE_URL}/posts/${p.slug}/`, lastModified: p.updated })),
    { url: `${SITE_URL}/about/` },
    { url: `${SITE_URL}/contact/` },
    { url: `${SITE_URL}/privacy/` },
    { url: `${SITE_URL}/disclaimer/` },
  ];
}
