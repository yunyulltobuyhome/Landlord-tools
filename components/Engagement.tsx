"use client";

import { useCallback, useEffect, useState } from "react";

type Comment = { id: number; nickname: string; secret: boolean; body: string | null; created_at: number };

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api/${path}`, {
    ...init,
    headers: { "Content-Type": "application/json", ...(init?.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || "error"), { status: res.status });
  return data as T;
}

const fmt = (t: number) => {
  const d = new Date(t);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

const input = "w-full px-3 py-2 text-[15px]";
const inputStyle = { border: "1px solid var(--line)", borderRadius: 6, background: "#fff" } as const;

export default function Engagement({ slug }: { slug: string }) {
  const [enabled, setEnabled] = useState(false);
  const [views, setViews] = useState(0);
  const [likes, setLikes] = useState(0);
  const [liked, setLiked] = useState(false);
  const [comments, setComments] = useState<Comment[]>([]);
  const [revealed, setRevealed] = useState<Record<number, string>>({});
  const [form, setForm] = useState({ nickname: "", password: "", body: "", secret: false, website: "" });
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const loadComments = useCallback(async () => {
    const r = await api<{ comments: Comment[] }>(`comments?slug=${slug}`);
    setComments(r.comments);
  }, [slug]);

  useEffect(() => {
    (async () => {
      try {
        const key = `viewed:${slug}`;
        let seen = false;
        try { seen = sessionStorage.getItem(key) === "1"; } catch {}
        if (!seen) {
          await api("view", { method: "POST", body: JSON.stringify({ slug }) });
          try { sessionStorage.setItem(key, "1"); } catch {}
        }
        const s = await api<{ views: number; likes: number; liked: boolean }>(`stats?slug=${slug}`);
        setViews(s.views); setLikes(s.likes); setLiked(s.liked);
        await loadComments();
        setEnabled(true);
      } catch {
        setEnabled(false); // 서버 기능이 연결되지 않은 환경에서는 숨김
      }
    })();
  }, [slug, loadComments]);

  if (!enabled) return null;

  const like = async () => {
    if (liked) return;
    try {
      const r = await api<{ likes: number }>("like", { method: "POST", body: JSON.stringify({ slug }) });
      setLikes(r.likes); setLiked(true);
    } catch {}
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true); setMsg("");
    try {
      await api("comments", { method: "POST", body: JSON.stringify({ slug, ...form }) });
      setForm({ nickname: form.nickname, password: "", body: "", secret: false, website: "" });
      setMsg("댓글이 등록됐습니다.");
      await loadComments();
    } catch (err) {
      setMsg((err as Error).message === "error" ? "등록하지 못했습니다. 잠시 후 다시 시도하세요." : (err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const withPassword = async (c: Comment, action: "reveal" | "delete") => {
    const pw = window.prompt(action === "reveal" ? "댓글을 쓸 때 정한 비밀번호를 입력하세요." : "삭제하려면 비밀번호를 입력하세요.");
    if (!pw) return;
    try {
      const r = await api<{ body?: string }>(`comments/${action}`, { method: "POST", body: JSON.stringify({ id: c.id, password: pw }) });
      if (action === "reveal" && r.body) setRevealed({ ...revealed, [c.id]: r.body });
      if (action === "delete") await loadComments();
    } catch (err) {
      window.alert((err as Error).message);
    }
  };

  return (
    <section className="mt-12" aria-label="공감과 댓글">
      <div className="flex items-center gap-4 flex-wrap">
        <button
          type="button"
          onClick={like}
          aria-pressed={liked}
          className="flex items-center gap-2 px-4 py-2 font-medium text-[15px]"
          style={{ border: `1px solid ${liked ? "#e0475a" : "var(--line)"}`, borderRadius: 999, background: liked ? "#fdecef" : "#fff", color: liked ? "#c62f45" : "var(--ink)" }}
        >
          <span aria-hidden>{liked ? "♥" : "♡"}</span> 공감 {likes.toLocaleString("ko-KR")}
        </button>
        <span className="text-sm" style={{ color: "var(--sub)" }}>조회 {views.toLocaleString("ko-KR")}</span>
      </div>

      <h2 className="text-lg font-bold mt-10">댓글 {comments.length}</h2>
      <ul className="mt-4 space-y-3">
        {comments.map((c) => (
          <li key={c.id} className="p-4" style={{ background: "#fff", border: "1px solid var(--line)", borderRadius: 6 }}>
            <p className="flex justify-between gap-3 text-sm">
              <span className="font-bold">{c.nickname}{c.secret && <span className="ml-2 font-normal" style={{ color: "var(--sub)" }}>🔒 비밀 댓글</span>}</span>
              <span style={{ color: "var(--sub)" }}>{fmt(c.created_at)}</span>
            </p>
            <p className="mt-2 text-[15px] leading-relaxed whitespace-pre-wrap break-words">
              {c.secret ? (revealed[c.id] ?? <span style={{ color: "var(--sub)" }}>비밀 댓글입니다. 작성자와 운영자만 볼 수 있습니다.</span>) : c.body}
            </p>
            <p className="mt-2 flex gap-3 text-[13px]" style={{ color: "var(--sub)" }}>
              {c.secret && !revealed[c.id] && <button type="button" className="underline" onClick={() => withPassword(c, "reveal")}>비밀번호로 보기</button>}
              <button type="button" className="underline" onClick={() => withPassword(c, "delete")}>삭제</button>
            </p>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="mt-6 grid gap-3 p-4" style={{ background: "#f6f4ee", borderRadius: 6 }}>
        <div className="grid sm:grid-cols-2 gap-3">
          <input className={input} style={inputStyle} placeholder="닉네임" maxLength={20} value={form.nickname} onChange={(e) => setForm({ ...form, nickname: e.target.value })} required />
          <input className={input} style={inputStyle} type="password" placeholder="비밀번호 (수정·삭제용, 4자 이상)" maxLength={50} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </div>
        <input tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} />
        <textarea className={input} style={{ ...inputStyle, minHeight: 100 }} placeholder="댓글을 남겨 주세요. 연락처·이메일 같은 개인정보는 적지 마세요." maxLength={1000} value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} required />
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.secret} onChange={(e) => setForm({ ...form, secret: e.target.checked })} /> 비밀 댓글 (작성자와 운영자만 보기)
          </label>
          <button type="submit" disabled={busy} className="px-5 py-2 font-bold text-white text-[15px]" style={{ background: "var(--ink)", borderRadius: 6, opacity: busy ? 0.6 : 1 }}>
            등록
          </button>
        </div>
        {msg && <p className="text-sm" role="status">{msg}</p>}
      </form>
    </section>
  );
}
