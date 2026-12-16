// 사용법: node scripts/images/render.js [slug]   (slug를 빼면 전체 글을 다시 그림)
// 표지(cover.png, 1200x630)와 도표(fig-1.png, 1200x675)를 public/images/posts/<slug>/ 에 만듭니다.
// 새 글을 쓰면 figs.js에 도표 정의를, icons.js에 아이콘을 추가하세요.
// 도표를 여러 장 넣으려면 figs.js 값에 배열을 주면 fig-1.png, fig-2.png ... 로 저장됩니다.
// 도표 종류: stack, bars, line, hbars, steps, rows, compare(두 가지 비교), checklist(체크리스트), stats(큰 숫자 카드)
// 표지 제목: 제목이 30자를 넘으면 첫 ?, :, , 앞부분만 씁니다. frontmatter에 coverTitle을 넣으면 그 문구를 씁니다.
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const ROOT = path.resolve(__dirname, "..", "..");
const SP = require("os").tmpdir();
const icons = require("./icons.js");
const figs = require("./figs.js");
const CAT = { money:{n:"재테크",c:"#0f8a5f",l:"#dff3ea",bg:"#e9f7f0"}, policy:{n:"정책·제도",c:"#6b4fd8",l:"#ece8fc",bg:"#f3f0ff"}, it:{n:"IT·테크",c:"#3182f6",l:"#e1edfe",bg:"#ebf3ff"}, life:{n:"생활 꿀팁",c:"#d9730d",l:"#fdebd6",bg:"#fff3e6"} };
const css = `@import url("file://${ROOT}/node_modules/pretendard/dist/web/variable/pretendardvariable.css");
*{box-sizing:border-box;margin:0}body{font-family:"Pretendard Variable";word-break:keep-all;color:#191f28;letter-spacing:-0.02em}`;
const fmt = n => n.toLocaleString("ko-KR");

function posts() {
  return fs.readdirSync(`${ROOT}/content/posts`).filter(f=>f.endsWith(".md")).map(f=>{
    const raw = fs.readFileSync(`${ROOT}/content/posts/${f}`,"utf8");
    const m = (k)=> (raw.match(new RegExp(`^${k}: (.*)$`,"m"))||[])[1];
    return { slug:f.replace(".md",""), title:m("coverTitle")||m("title"), cat:m("category") };
  });
}
function coverHTML(p){
  // 왼쪽 색 막대 + 카테고리 + 제목(왼쪽) + 아이콘 카드(오른쪽)
  const c = CAT[p.cat]; const ic = icons(c.c,c.l)[p.slug] || "";
  let t = p.title || "";
  if (t.length > 30) { const m = t.match(/^(.{10,}?[?:,])\s/); if (m) t = m[1].replace(/[:,]$/, ""); }
  const fs = t.length <= 20 ? 58 : t.length <= 30 ? 52 : 46;
  return `<html><head><style>${css}
  body{width:1200px;height:630px;background:${c.bg};position:relative;overflow:hidden}
  .bar{position:absolute;left:0;top:0;width:14px;height:630px;background:${c.c}}
  .cat{position:absolute;left:72px;top:68px;font-size:28px;font-weight:800;color:${c.c}}
  .title{position:absolute;left:72px;top:140px;width:680px;font-size:${fs}px;font-weight:800;line-height:1.38;letter-spacing:-0.03em;display:-webkit-box;-webkit-line-clamp:4;-webkit-box-orient:vertical;overflow:hidden}
  .site{position:absolute;left:72px;bottom:56px;font-size:26px;font-weight:800;color:#4e5968}
  .ic{position:absolute;right:72px;top:50%;transform:translateY(-50%);width:326px;height:326px;background:#fff;border-radius:28px;border:2px solid ${c.l};display:flex;align-items:center;justify-content:center}
  </style></head><body><div class="bar"></div><div class="cat">${c.n}</div><div class="title">${t}</div><div class="site">생활공식</div>
  <div class="ic"><svg viewBox="0 0 240 240" width="240" height="240">${ic}</svg></div></body></html>`;
}
function head(spec, color){ return `<div style="position:absolute;left:60px;top:44px;font-size:38px;font-weight:800;letter-spacing:-0.02em">${spec.title}</div><div style="position:absolute;left:60px;top:104px;width:60px;height:5px;background:${color}"></div>`; }
function foot(spec){ return `<div style="position:absolute;left:60px;bottom:28px;font-size:20px;color:#7a7f89">${spec.note?spec.note+" · ":""}생활공식</div>`; }
function figHTML(p, spec){
  const W=1200,H=675; let body="";
  if(spec.type==="stack"){
    let x=60; const tw=1080;
    const segs = spec.items.map(it=>{ const w=Math.round(tw*it.v/spec.total); const s=`<div style="position:absolute;left:${x}px;top:230px;width:${w-4}px;height:150px;background:${it.c};color:#fff;font-size:40px;font-weight:800;display:flex;align-items:center;justify-content:center">${it.v>=30?it.v:""}</div>`; x+=w; return s; }).join("");
    const legend = spec.items.map((it,i)=>`<div style="position:absolute;left:${60+i*270}px;top:430px"><div style="display:flex;align-items:center;gap:10px"><span style="width:20px;height:20px;background:${it.c};display:inline-block"></span><span style="font-size:30px;font-weight:700">${it.l}</span></div><div style="font-size:26px;color:#5d6169;margin-top:6px;padding-left:30px">${it.v}${spec.unit} · ${Math.round(it.v/spec.total*100)}%</div></div>`).join("");
    body = `<div style="position:absolute;left:60px;top:170px;font-size:26px;color:#5d6169">합계 ${spec.total}${spec.unit}</div>${segs}${legend}`;
  }
  if(spec.type==="bars"){
    const n=spec.groups.length, area={x:90,y:170,w:1020,h:320}, max=Math.max(...spec.groups.flatMap(g=>g.v))*1.15;
    const gw=area.w/n; const bw=Math.min(90, (gw-60)/spec.series.length);
    let svg=""; spec.groups.forEach((g,i)=>{ const cx=area.x+gw*i+gw/2; g.v.forEach((v,j)=>{ const h=v/max*area.h; const bx=cx - (spec.series.length*bw)/2 + j*bw + (j? 0:0); svg+=`<rect x="${bx}" y="${area.y+area.h-h}" width="${bw-6}" height="${h}" fill="${g.c||spec.colors[j]}"/><text x="${bx+(bw-6)/2}" y="${area.y+area.h-h-12}" font-size="28" font-weight="700" text-anchor="middle" font-family="Pretendard Variable">${fmt(v)}</text>`;});
      g.l.split("\n").forEach((t,k)=>{ svg+=`<text x="${cx}" y="${area.y+area.h+40+k*32}" font-size="26" text-anchor="middle" fill="#3d4047" font-family="Pretendard Variable">${t}</text>`;}); });
    svg+=`<line x1="${area.x-10}" x2="${area.x+area.w}" y1="${area.y+area.h}" y2="${area.y+area.h}" stroke="#c9c5ba" stroke-width="2"/>`;
    const lg = spec.series.length>1 ? spec.series.map((s,i)=>`<span style="margin-right:30px;font-size:24px"><span style="display:inline-block;width:18px;height:18px;background:${spec.colors[i]};margin-right:8px"></span>${s}</span>`).join(""):"";
    body = `<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">${svg}</svg><div style="position:absolute;right:60px;top:60px">${lg}</div><div style="position:absolute;left:60px;top:132px;font-size:22px;color:#7a7f89">단위: ${spec.unit}</div>`;
  }
  if(spec.type==="line"){
    const area={x:130,y:170,w:940,h:360}; const all=spec.series.flatMap(s=>s.v); const max=Math.ceil(Math.max(...all)/1000)*1000; const xs=spec.xs; const X=i=>area.x+area.w*i/(xs.length-1); const Y=v=>area.y+area.h-v/max*area.h;
    let svg=""; for(let g=0;g<=max;g+=1000){ svg+=`<line x1="${area.x}" x2="${area.x+area.w}" y1="${Y(g)}" y2="${Y(g)}" stroke="#e7e4dc"/><text x="${area.x-14}" y="${Y(g)+8}" font-size="22" text-anchor="end" fill="#7a7f89" font-family="Pretendard Variable">${fmt(g)}</text>`; }
    xs.forEach((x,i)=>{ svg+=`<text x="${X(i)}" y="${area.y+area.h+40}" font-size="24" text-anchor="middle" fill="#3d4047" font-family="Pretendard Variable">${x}${spec.xlabel}</text>`; });
    spec.series.forEach(s=>{ svg+=`<polyline fill="none" stroke="${s.c}" stroke-width="6" points="${s.v.map((v,i)=>X(i)+","+Y(v)).join(" ")}"/>`+s.v.map((v,i)=>`<circle cx="${X(i)}" cy="${Y(v)}" r="7" fill="${s.c}"/>`).join(""); const last=s.v[s.v.length-1]; svg+=`<text x="${X(xs.length-1)-10}" y="${Y(last)-18}" font-size="28" font-weight="800" text-anchor="end" fill="${s.c}" font-family="Pretendard Variable">${s.l} ${fmt(last)}</text>`;});
    body=`<svg width="${W}" height="${H}" style="position:absolute;left:0;top:0">${svg}</svg><div style="position:absolute;left:60px;top:132px;font-size:22px;color:#7a7f89">단위: ${spec.unit}</div>`;
  }
  if(spec.type==="hbars"){
    const max=Math.max(...spec.items.map(i=>i.m)); const rows=spec.items.map((it,i)=>`<div style="position:absolute;left:60px;top:${160+i*72}px;width:1080px;height:56px"><div style="position:absolute;left:0;top:10px;font-size:28px;width:200px">${it.l}</div><div style="position:absolute;left:210px;top:6px;height:44px;width:${Math.round(520*it.m/max)}px;background:${spec.color}"></div><div style="position:absolute;left:${210+Math.round(520*it.m/max)+16}px;top:8px;font-size:26px;font-weight:700">${fmt(it.m)}원 <span style="font-weight:400;color:#7a7f89">(연 ${fmt(it.m*12)}원)</span></div></div>`).join("");
    body = rows + `<div style="position:absolute;left:60px;top:520px;width:1080px;padding:16px 28px;background:#e6f1ec;font-size:34px;font-weight:800;color:#14503c">${spec.total}</div>`;
  }
  if(spec.type==="steps"){
    const cols=spec.cols, gap=24, cw=(1080-gap*(cols-1))/cols, rowsN=Math.ceil(spec.items.length/cols), top=160, ch=spec.warn?(rowsN>1?190:260):(rowsN>1?210:300);
    body = spec.items.map((it,i)=>{ const r=Math.floor(i/cols), c=i%cols; return `<div style="position:absolute;left:${60+c*(cw+gap)}px;top:${top+r*(ch+gap)}px;width:${cw}px;height:${ch}px;background:#fff;border:2px solid #e7e4dc;border-top:6px solid ${spec.color};padding:20px 22px"><div style="font-size:${it[0].length>2?24:36}px;font-weight:800;color:${spec.color}">${it[0]}</div><div style="font-size:30px;font-weight:800;margin-top:8px;line-height:1.25">${it[1]}</div><div style="font-size:23px;color:#5d6169;margin-top:10px;line-height:1.45">${it[2]}</div></div>`;}).join("");
    if(spec.warn) body += `<div style="position:absolute;left:60px;top:${top+ch+60}px;width:1080px;padding:20px 28px;background:#fdecea;border-left:8px solid #c0392b;font-size:32px;font-weight:800;color:#8e2418">⚠ ${spec.warn}</div>`;
  }
  if(spec.type==="compare"){
    // 두 가지 비교: left/right = {t:제목, sub:부제, items:[...], good:true/false}
    const card=(c,x)=>{ const col=c.good===false?"#c0392b":(c.good?"#1f7a5c":spec.color); return `<div style="position:absolute;left:${x}px;top:160px;width:520px;height:440px;background:#fff;border:2px solid #e7e4dc;border-top:8px solid ${col};padding:30px 34px"><div style="font-size:36px;font-weight:900;color:${col}">${c.t}</div>${c.sub?`<div style="font-size:24px;color:#5d6169;margin-top:6px">${c.sub}</div>`:""}<div style="margin-top:22px">${c.items.map(i=>`<div style="font-size:27px;line-height:1.45;margin-top:14px;padding-left:34px;position:relative"><span style="position:absolute;left:0;top:0;font-weight:900;color:${col}">${c.good===false?"✕":"✓"}</span>${i}</div>`).join("")}</div></div>`; };
    body = card(spec.left,60)+card(spec.right,620)+`<div style="position:absolute;left:560px;top:345px;width:80px;height:80px;border-radius:40px;background:#191f28;color:#fff;font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center">VS</div>`;
  }
  if(spec.type==="checklist"){
    // 체크리스트: items=[[제목, 설명], ...] 최대 6개, 2열
    const n=spec.items.length, cols=n>3?2:1, rowsN=Math.ceil(n/cols), cw=cols===2?530:1080, rh=Math.min(130,(440-(rowsN-1)*16)/rowsN);
    body = spec.items.map((it,i)=>{ const r=i%rowsN, c=Math.floor(i/rowsN); return `<div style="position:absolute;left:${60+c*(cw+20)}px;top:${165+r*(rh+16)}px;width:${cw}px;height:${rh}px;background:#fff;border:2px solid #e7e4dc;display:flex;align-items:center;gap:20px;padding:0 26px"><span style="flex:none;width:46px;height:46px;border-radius:12px;background:${spec.color};color:#fff;font-size:30px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</span><div><div style="font-size:29px;font-weight:800;line-height:1.25">${it[0]}</div>${it[1]?`<div style="font-size:22px;color:#5d6169;margin-top:4px;line-height:1.35">${it[1]}</div>`:""}</div></div>`; }).join("");
  }
  if(spec.type==="stats"){
    // 큰 숫자 카드: items=[[숫자, 설명], ...] 2~4개
    const n=spec.items.length, gap=24, cw=(1080-gap*(n-1))/n;
    body = spec.items.map((it,i)=>`<div style="position:absolute;left:${60+i*(cw+gap)}px;top:190px;width:${cw}px;height:330px;background:#fff;border:2px solid #e7e4dc;border-radius:24px;padding:40px 30px;text-align:center"><div style="font-size:${n>3?44:64}px;font-weight:900;color:${spec.color};letter-spacing:-0.03em;line-height:1.1">${it[0]}</div><div style="font-size:27px;font-weight:700;margin-top:26px;line-height:1.4">${it[1]}</div>${it[2]?`<div style="font-size:22px;color:#5d6169;margin-top:10px;line-height:1.4">${it[2]}</div>`:""}</div>`).join("");
  }
  if(spec.type==="rows"){
    const rs=spec.items.length>3?112:150, rh=spec.items.length>3?96:128; body = spec.items.map((it,i)=>`<div style="position:absolute;left:60px;top:${165+i*rs}px;width:1080px;height:${rh}px;background:#fff;border:2px solid #e7e4dc;display:flex;align-items:center"><div style="width:380px;padding:0 28px;font-size:32px;font-weight:800;color:${spec.color};line-height:1.3">${it[0]}</div><div style="font-size:40px;color:#b0aca0">→</div><div style="padding:0 28px;font-size:28px;line-height:1.4;flex:1">${it[1]}</div></div>`).join("");
  }
  return `<html><head><style>${css}body{width:${W}px;height:${H}px;background:#f9fafb;position:relative;overflow:hidden}</style></head><body>${head(spec,CAT[p.cat].c)}${body}${foot(spec)}</body></html>`;
}
(async()=>{
  const browser = await chromium.launch(require("fs").existsSync("/opt/pw-browsers/chromium") ? {executablePath:"/opt/pw-browsers/chromium"} : {}); const only = process.argv[2];
  const tmp = path.join(SP,"lifegongsik-render"); fs.mkdirSync(tmp,{recursive:true});
  for(const p of posts()){
    if(only && p.slug!==only) continue;
    const out = `${ROOT}/public/images/posts/${p.slug}`; fs.mkdirSync(out,{recursive:true});
    const spec = figs[p.slug]; if(!spec) throw new Error("no fig "+p.slug);
    const specs = Array.isArray(spec) ? spec : [spec];  // 배열이면 fig-1, fig-2, fig-3 ...
    const jobs = [["cover",coverHTML(p),1200,630], ...specs.map((sp,i)=>[`fig-${i+1}`,figHTML(p,sp),1200,675])];
    for(const [name,html,w,h] of jobs){
      const f=path.join(tmp,`${p.slug}-${name}.html`); fs.writeFileSync(f,html);
      const page = await browser.newPage({viewport:{width:w,height:h}});
      await page.goto("file://"+f); await page.evaluate(()=>document.fonts.ready); await page.waitForTimeout(300);
      await page.screenshot({path:`${out}/${name}.png`}); await page.close();
    }
    console.log("done",p.slug);
  }
  await browser.close();
})();
