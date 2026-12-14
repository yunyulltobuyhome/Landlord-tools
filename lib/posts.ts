import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";
import type { CategoryKey } from "./site";
import crypto from "crypto";
/** 표지 파일 내용이 바뀌면 주소도 바뀌도록 짧은 해시를 붙입니다(브라우저 캐시 대응). */
function coverVersion(slug: string): string {
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), "public", "images", "posts", slug, "cover.png"));
    return crypto.createHash("md5").update(buf).digest("hex").slice(0, 8);
  } catch {
    return "1";
  }
}


export type Post = {
  slug: string;
  title: string;
  description: string;
  summary: string;
  sources: { name: string; url: string }[];
  category: CategoryKey;
  date: string;
  /** 마지막으로 내용을 고친 날(없으면 date) */
  updated: string;
  cover: string;
  coverAlt: string;
  tags: string[];
  html: string;
  segments: { html?: string; calc?: string }[];
  toc: { id: string; text: string }[];
  minutes: number;
  chars: number;
};

const DIR = path.join(process.cwd(), "content", "posts");

function parseFrontmatter(raw: string) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error("frontmatter missing");
  const meta: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    if (i < 0) continue;
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"|"$/g, "");
  }
  return { meta, body: m[2] };
}

function slugifyHeading(text: string, i: number) {
  return `s${i + 1}`;
}

let cache: Post[] | null = null;

export function getAllPosts(): Post[] {
  if (cache) return cache;
  const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".md"));
  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const { meta, body } = parseFrontmatter(fs.readFileSync(path.join(DIR, file), "utf8"));
    const toc: { id: string; text: string }[] = [];
    const renderer = new marked.Renderer();
    renderer.heading = ({ tokens, depth }) => {
      const text = tokens.map((t) => ("text" in t ? (t as { text: string }).text : "")).join("");
      const inner = marked.Parser.parseInline(tokens);
      if (depth === 2) {
        const id = slugifyHeading(text, toc.length);
        toc.push({ id, text });
        return `<h2 id="${id}">${inner}</h2>\n`;
      }
      return `<h${depth}>${inner}</h${depth}>\n`;
    };
    renderer.image = ({ href, title, text }) =>
      `<figure><img src="${href}" alt="${text}" width="1200" height="675" loading="lazy" decoding="async" />${
        title ? `<figcaption>${title}</figcaption>` : ""
      }</figure>`;
    const html = marked.parse(body, { renderer, async: false }) as string;
    const segments = html
      .split(/<!--\s*calc:([a-z0-9-]+)\s*-->/)
      .map((part, i) => (i % 2 ? { calc: part } : { html: part }))
      .filter((s) => s.calc || (s.html && s.html.trim()));
    const chars = body.replace(/\s/g, "").length;
    return {
      slug,
      title: meta.title,
      description: meta.description,
      summary: meta.summary || "",
      sources: (meta.sources || "").split(";;").map((s) => s.trim()).filter(Boolean).map((s) => { const [name, url] = s.split("|"); return { name: name.trim(), url: url.trim() }; }),
      category: meta.category as CategoryKey,
      date: meta.date,
      updated: meta.updated && meta.updated > meta.date ? meta.updated : meta.date,
      cover: `/images/posts/${slug}/cover.png?v=${coverVersion(slug)}`,
      coverAlt: meta.coverAlt || meta.title,
      tags: (meta.tags || "").split(",").map((s) => s.trim()).filter(Boolean),
      html,
      segments,
      toc,
      chars,
      minutes: Math.max(1, Math.round(chars / 500)),
    } satisfies Post;
  });
  posts.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)));
  cache = posts;
  return posts;
}

export function getPost(slug: string) {
  return getAllPosts().find((p) => p.slug === slug);
}

export function getRelated(post: Post, n = 3) {
  const all = getAllPosts().filter((p) => p.slug !== post.slug);
  const same = all.filter((p) => p.category === post.category);
  const other = all.filter((p) => p.category !== post.category);
  return [...same, ...other].slice(0, n);
}

export function formatDate(d: string) {
  const [y, m, day] = d.split("-");
  return `${y}년 ${Number(m)}월 ${Number(day)}일`;
}
