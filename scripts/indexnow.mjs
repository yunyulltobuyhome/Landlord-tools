// 배포(Cloudflare Pages, main 브랜치)할 때만 IndexNow로 새 주소를 알립니다.
// 네트워크 오류가 나도 빌드는 절대 실패하지 않습니다.
import { readFileSync } from "node:fs";

const KEY = "c22dca5c6a3e9f6c924c77806d9962a7";
const HOST = "golandlordtools.com";

try {
  if (process.env.CF_PAGES !== "1" || process.env.CF_PAGES_BRANCH !== "main") {
    console.log("[indexnow] skipped (not a production Cloudflare Pages build)");
    process.exit(0);
  }
  const xml = readFileSync("out/sitemap.xml", "utf8");
  const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
    signal: AbortSignal.timeout(15000),
  });
  console.log("[indexnow] submitted", urlList.length, "urls, status", res.status);
} catch (e) {
  console.log("[indexnow] failed (ignored):", e?.message ?? e);
}
process.exit(0);
