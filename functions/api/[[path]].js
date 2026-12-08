// 조회수·공감·댓글 API (Cloudflare Pages Functions + D1)
// 대시보드에서 D1 데이터베이스를 "DB"라는 이름으로 이 프로젝트에 연결해야 동작합니다.
// 환경변수 ADMIN_PASSWORD 를 설정하면 관리자가 비밀 댓글을 보고 모든 댓글을 지울 수 있습니다.

const SLUG = /^[a-z0-9-]{1,80}$/;
const enc = new TextEncoder();
let ready = false;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" },
  });

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");

async function sha256(text) {
  return hex(await crypto.subtle.digest("SHA-256", enc.encode(text)));
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(salt), iterations: 10000 }, key, 256);
  return hex(bits);
}

function safeEqual(a, b) {
  if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}

async function setup(db) {
  if (ready) return;
  await db.batch([
    db.prepare("CREATE TABLE IF NOT EXISTS post_stats (slug TEXT PRIMARY KEY, views INTEGER NOT NULL DEFAULT 0, likes INTEGER NOT NULL DEFAULT 0)"),
    db.prepare("CREATE TABLE IF NOT EXISTS post_likes (slug TEXT NOT NULL, who TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (slug, who))"),
    db.prepare("CREATE TABLE IF NOT EXISTS comments (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT NOT NULL, nickname TEXT NOT NULL, body TEXT NOT NULL, secret INTEGER NOT NULL DEFAULT 0, pw_hash TEXT NOT NULL, salt TEXT NOT NULL, who TEXT NOT NULL, created_at INTEGER NOT NULL)"),
    db.prepare("CREATE INDEX IF NOT EXISTS comments_slug ON comments (slug, id)"),
  ]);
  ready = true;
}

// IP는 저장하지 않고, 하루 단위로 바뀌는 해시만 남깁니다(중복 공감·도배 방지용).
async function visitor(request, env) {
  const ip = request.headers.get("CF-Connecting-IP") || "0.0.0.0";
  const day = new Date().toISOString().slice(0, 10);
  return (await sha256(`${env.HASH_SALT || "lifegongsik"}|${ip}|${day}`)).slice(0, 32);
}

async function body(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

function isAdmin(env, password) {
  return !!env.ADMIN_PASSWORD && safeEqual(String(password || ""), String(env.ADMIN_PASSWORD));
}

const publicComment = (c) => ({
  id: c.id,
  nickname: c.nickname,
  secret: !!c.secret,
  body: c.secret ? null : c.body,
  created_at: c.created_at,
});

export async function onRequest(context) {
  const { request, env, params } = context;
  const db = env.DB;
  if (!db) return json({ error: "not_configured" }, 503);
  await setup(db);

  const path = (params.path || []).join("/");
  const url = new URL(request.url);
  const method = request.method;

  // 통계 조회
  if (path === "stats" && method === "GET") {
    const slug = url.searchParams.get("slug") || "";
    if (!SLUG.test(slug)) return json({ error: "bad_slug" }, 400);
    const row = await db.prepare("SELECT views, likes FROM post_stats WHERE slug = ?").bind(slug).first();
    const who = await visitor(request, env);
    const liked = await db.prepare("SELECT 1 FROM post_likes WHERE slug = ? AND who = ?").bind(slug, who).first();
    return json({ views: row?.views || 0, likes: row?.likes || 0, liked: !!liked });
  }

  // 조회수 +1 (브라우저 세션당 1회는 화면 쪽에서 제한)
  if (path === "view" && method === "POST") {
    const { slug } = await body(request);
    if (!SLUG.test(slug || "")) return json({ error: "bad_slug" }, 400);
    await db.prepare("INSERT INTO post_stats (slug, views) VALUES (?, 1) ON CONFLICT(slug) DO UPDATE SET views = views + 1").bind(slug).run();
    return json({ ok: true });
  }

  // 공감 (같은 방문자는 하루에 글당 1회)
  if (path === "like" && method === "POST") {
    const { slug } = await body(request);
    if (!SLUG.test(slug || "")) return json({ error: "bad_slug" }, 400);
    const who = await visitor(request, env);
    const ins = await db.prepare("INSERT OR IGNORE INTO post_likes (slug, who, created_at) VALUES (?, ?, ?)").bind(slug, who, Date.now()).run();
    if (ins.meta.changes > 0) {
      await db.prepare("INSERT INTO post_stats (slug, likes) VALUES (?, 1) ON CONFLICT(slug) DO UPDATE SET likes = likes + 1").bind(slug).run();
    }
    const row = await db.prepare("SELECT likes FROM post_stats WHERE slug = ?").bind(slug).first();
    return json({ likes: row?.likes || 0, liked: true });
  }

  // 댓글 목록
  if (path === "comments" && method === "GET") {
    const slug = url.searchParams.get("slug") || "";
    if (!SLUG.test(slug)) return json({ error: "bad_slug" }, 400);
    const { results } = await db.prepare("SELECT id, nickname, body, secret, created_at FROM comments WHERE slug = ? ORDER BY id ASC LIMIT 300").bind(slug).all();
    return json({ comments: results.map(publicComment) });
  }

  // 댓글 작성
  if (path === "comments" && method === "POST") {
    const b = await body(request);
    const slug = String(b.slug || "");
    const nickname = String(b.nickname || "").trim();
    const text = String(b.body || "").trim();
    const password = String(b.password || "");
    if (!SLUG.test(slug)) return json({ error: "bad_slug" }, 400);
    if (b.website) return json({ ok: true }); // 스팸봇이 채우는 숨은 칸
    if (nickname.length < 1 || nickname.length > 20) return json({ error: "닉네임은 1~20자로 입력하세요." }, 400);
    if (text.length < 2 || text.length > 1000) return json({ error: "댓글은 2~1,000자로 입력하세요." }, 400);
    if (password.length < 4 || password.length > 50) return json({ error: "비밀번호는 4자 이상 입력하세요." }, 400);
    if ((text.match(/https?:\/\//g) || []).length > 2) return json({ error: "링크가 너무 많은 댓글은 등록할 수 없습니다." }, 400);
    const who = await visitor(request, env);
    const last = await db.prepare("SELECT created_at FROM comments WHERE who = ? ORDER BY id DESC LIMIT 1").bind(who).first();
    if (last && Date.now() - last.created_at < 20000) return json({ error: "잠시 후 다시 작성해 주세요." }, 429);
    const salt = crypto.randomUUID();
    const pw = await hashPassword(password, salt);
    const r = await db
      .prepare("INSERT INTO comments (slug, nickname, body, secret, pw_hash, salt, who, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)")
      .bind(slug, nickname, text, b.secret ? 1 : 0, pw, salt, who, Date.now())
      .run();
    return json({ ok: true, id: r.meta.last_row_id });
  }

  // 비밀 댓글 보기 / 댓글 삭제 (작성 비밀번호 또는 관리자 비밀번호)
  if ((path === "comments/reveal" || path === "comments/delete") && method === "POST") {
    const { id, password } = await body(request);
    const c = await db.prepare("SELECT * FROM comments WHERE id = ?").bind(Number(id) || 0).first();
    if (!c) return json({ error: "댓글을 찾을 수 없습니다." }, 404);
    const ok = isAdmin(env, password) || safeEqual(await hashPassword(String(password || ""), c.salt), c.pw_hash);
    if (!ok) return json({ error: "비밀번호가 맞지 않습니다." }, 403);
    if (path === "comments/reveal") return json({ body: c.body });
    await db.prepare("DELETE FROM comments WHERE id = ?").bind(c.id).run();
    return json({ ok: true });
  }

  return json({ error: "not_found" }, 404);
}
