import type { Metadata } from "next";
import { SITE_NAME } from "./site";

export const DEFAULT_OG = { url: "/og-default.png", width: 1200, height: 630, alt: "생활공식 - 돈, IT, 살림을 숫자로 따져보는 생활 정보" };

export function pageMeta(opts: { title: string; description: string; path: string; absoluteTitle?: boolean }): Metadata {
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_NAME,
      title: opts.title,
      description: opts.description,
      url: opts.path,
      images: [DEFAULT_OG],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [DEFAULT_OG.url] },
  };
}
