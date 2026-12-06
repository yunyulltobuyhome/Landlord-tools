import { getAllPosts } from "@/lib/posts";
import { CATEGORIES, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rfc822 = (d: string) => new Date(d + "T09:00:00+09:00").toUTCString();

export function GET() {
  const posts = getAllPosts();
  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/posts/${p.slug}/`;
      const body = `<p>${esc(p.summary || p.description)}</p><p><img src="${SITE_URL}${p.cover}" alt="${esc(p.coverAlt)}" /></p><p>${esc(p.description)}</p>`;
      return `<item>
<title>${esc(p.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<pubDate>${rfc822(p.date)}</pubDate>
<category>${esc(CATEGORIES[p.category].name)}</category>
${p.tags.map((t) => `<category>${esc(t)}</category>`).join("")}
<description><![CDATA[${body}]]></description>
</item>`;
    })
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(SITE_NAME)}</title>
<link>${SITE_URL}/</link>
<atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
<description>${esc(SITE_DESCRIPTION)}</description>
<language>ko</language>
<lastBuildDate>${posts[0] ? rfc822(posts[0].date) : new Date().toUTCString()}</lastBuildDate>
<image><url>${SITE_URL}/icon.png</url><title>${esc(SITE_NAME)}</title><link>${SITE_URL}/</link></image>
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
