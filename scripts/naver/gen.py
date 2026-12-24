# 네이버 블로그 원고 생성기
# 운영 원칙 (2026-12-20 사용자 결정: 네이버 블로그는 사이트와 따로 운영)
# - 본문에 lifegongsik.com 등 우리 사이트 링크 금지. 사이트 이름 언급도 하지 않음
# - 외부 링크는 공식 기관(go.kr, 공단·공사) 출처만 허용: ("src", 소제목, [(이름, 주소), ...])
# - 본문(표 포함) 공백 포함 2,000~4,000자 (2026-12-24부터, data10 이후)
# - 글마다 도입·끝맺음 말투를 다르게. "※ ○○년 ○월 기준", "👉 자세히 보기" 같은 고정 문구 반복 금지
#   (기준일 안내가 필요하면 문장 속에 자연스럽게 넣고 표현을 글마다 바꿈)
# - 태그는 핵심 4~5개
# - 복사 안내 문구는 복사 상자 밖에만 둠
# 사용법: python3 -I scripts/naver/gen.py data4 && node scripts/naver/render.js
# dataN.py에 원고 데이터를 넣으면 docs/naver-blog/<dir>/ 에 원고.html과 이미지가 생깁니다.
import json, os, sys, html as H
sys.path.insert(0, os.path.dirname(__file__))
import importlib
POSTS = importlib.import_module(sys.argv[1] if len(sys.argv)>1 else 'data').POSTS
OUT = "/home/user/Landlord-tools/docs/naver-blog"
ROOT = "/home/user/Landlord-tools"
jobs = []  # (png path, width, height, html)
FONT = f'@import url("file://{ROOT}/node_modules/pretendard/dist/web/variable/pretendardvariable.css");'
BASE = FONT + '*{margin:0;box-sizing:border-box}body{font-family:"Pretendard Variable";letter-spacing:-0.02em;word-break:keep-all;color:#191f28}'

def thumb_html(p):
    c, bg = p["color"], p["bg"]
    return f'''<html><head><style>{BASE}</style></head><body style="width:1080px;height:1080px;background:{bg};position:relative;overflow:hidden">
<div style="position:absolute;left:90px;top:110px;font-size:40px;font-weight:800;color:{c};background:#fff;padding:14px 30px;border-radius:999px">{p["cat"]}</div>
<div style="position:absolute;left:90px;right:90px;top:330px;font-size:118px;font-weight:900;line-height:1.2;letter-spacing:-0.04em">{p["thumb"][0]}<br><span style="color:{c}">{p["thumb"][1]}</span></div>
<div style="position:absolute;left:90px;top:680px;font-size:46px;font-weight:600;color:#4e5968">{p["thumb_sub"]}</div>
<div style="position:absolute;left:90px;bottom:100px;display:flex;align-items:center;gap:18px"><span style="display:inline-flex;width:72px;height:72px;border-radius:18px;background:#191f28;color:#fff;font-size:44px;font-weight:900;align-items:center;justify-content:center">생</span><span style="font-size:40px;font-weight:800">생활공식</span></div>
</body></html>'''

def info_html(p):
    c, bg, i = p["color"], p["bg"], p["info"]
    rows = "".join(f'<div style="display:flex;justify-content:space-between;align-items:center;padding:30px 40px;background:#fff;border-radius:22px;margin-top:18px;font-size:44px"><span style="font-weight:700">{a}</span><span style="font-weight:900;color:{c}">{b}</span></div>' for a,b in i["rows"])
    return f'''<html><head><style>{BASE}</style></head><body style="width:1080px;background:{bg};padding:90px 80px">
<div style="font-size:64px;font-weight:900">{i["title"]}</div><div style="width:80px;height:8px;background:{c};margin:30px 0 30px"></div>
{rows}<div style="margin-top:40px;font-size:34px;color:#4e5968;font-weight:600">{i["foot"]}</div>
<div style="margin-top:50px;font-size:32px;font-weight:800;color:#4e5968">생활공식</div></body></html>'''

def table_img_html(p, head, rows):
    c, bg = p["color"], p["bg"]
    th = "".join(f'<th style="padding:26px 22px;text-align:left;font-size:36px;background:{c};color:#fff">{h}</th>' for h in head)
    tr = "".join("<tr>"+"".join(f'<td style="padding:26px 22px;font-size:36px;border-top:2px solid #e5e8eb;background:#fff">{x}</td>' for x in r)+"</tr>" for r in rows)
    return f'''<html><head><style>{BASE}b{{color:{c}}}</style></head><body style="width:1080px;background:{bg};padding:70px 60px">
<table style="width:100%;border-collapse:collapse;border-radius:20px;overflow:hidden">{"<tr>"+th+"</tr>"}{tr}</table>
<div style="margin-top:36px;font-size:30px;font-weight:800;color:#4e5968">생활공식</div></body></html>'''


def pic_html(p, pic):
    c, bg = p["color"], p["bg"]
    if pic["kind"]=="check":
        rows="".join(f'<div style="display:flex;gap:26px;align-items:flex-start;background:#fff;border-radius:22px;padding:30px 34px;margin-top:18px"><span style="flex:none;width:60px;height:60px;border-radius:16px;background:{c};color:#fff;font-size:38px;font-weight:900;display:flex;align-items:center;justify-content:center">✓</span><div><div style="font-size:42px;font-weight:800">{a}</div><div style="font-size:32px;color:#4e5968;margin-top:6px">{b}</div></div></div>' for a,b in pic["items"])
    elif pic["kind"]=="steps":
        rows="".join(f'<div style="display:flex;gap:26px;align-items:center;background:#fff;border-radius:22px;padding:28px 34px;margin-top:18px"><span style="flex:none;width:72px;height:72px;border-radius:36px;background:{c};color:#fff;font-size:38px;font-weight:900;display:flex;align-items:center;justify-content:center">{i+1}</span><div><div style="font-size:42px;font-weight:800">{a}</div><div style="font-size:32px;color:#4e5968;margin-top:6px">{b}</div></div></div>' for i,(a,b) in enumerate(pic["items"]))
    else:  # compare
        def card(x,good):
            col = c if good else ("#8b95a1" if pic.get("neutral") else "#c0392b"); mark = "✓" if good else ("·" if pic.get("neutral") else "✕")
            return f'<div style="flex:1;background:#fff;border-radius:22px;border-top:10px solid {col};padding:34px 30px"><div style="font-size:44px;font-weight:900;color:{col}">{x["t"]}</div>'+"".join(f'<div style="font-size:32px;margin-top:20px;line-height:1.4"><b style="color:{col}">{mark}</b> {i}</div>' for i in x["items"])+'</div>'
        rows=f'<div style="display:flex;gap:22px;margin-top:20px">{card(pic["bad"],False)}{card(pic["good"],True)}</div>'
    return f'''<html><head><style>{BASE}</style></head><body style="width:1080px;background:{bg};padding:90px 80px">
<div style="font-size:60px;font-weight:900;line-height:1.25">{pic["title"]}</div><div style="width:80px;height:8px;background:{c};margin:30px 0 20px"></div>
{rows}<div style="margin-top:46px;font-size:32px;font-weight:800;color:#4e5968">생활공식</div></body></html>'''

def fn(p, base):
    """이미지 파일 이름 앞에 대표 키워드를 붙입니다(네이버 이미지 검색용)."""
    kw = p.get("kw")
    return f"{kw.replace(' ', '').replace('%', '')}-{base}" if kw else base

def seo_box(p):
    if not p.get("kw"): return ""
    subs = ", ".join(p.get("kw2", []))
    return f'''<div class="box" style="border:2px solid #ffd43b"><div class="lab" style="color:#8a5a00">검색 노출 체크 (발행 전)</div>
<b>대표 키워드:</b> {p["kw"]} &nbsp;·&nbsp; <b>보조 키워드:</b> {subs}<br>
1. 제목은 아래 그대로 (대표 키워드가 맨 앞에 있음)<br>
2. 이미지는 같은 폴더의 파일을 그대로 올리기 (파일 이름에 키워드가 들어 있음), 사진 순서대로<br>
3. 태그는 아래 순서 그대로 (대표 키워드가 첫 태그)<br>
4. 발행 설정에서 <b>전체공개</b>, <b>검색 허용</b>이 켜져 있는지 확인<br>
5. 발행 후 2~3시간 뒤 네이버에 제목을 검색해 블로그 탭에 뜨는지 확인 (안 뜨면 수정·재발행하지 말고 알려 주세요)</div>'''

def ph(name, note):
    return f'<p style="margin:24px 0;padding:18px;border:2px dashed #f59f00;background:#fff9db;color:#8a5a00;font-weight:700;text-align:center">📷 여기에 이미지 넣기 → <u>{name}</u> {note}</p>'

import re
from urllib.parse import urlparse
OFFICIAL = ("nhis.or.kr", "nps.or.kr", "khug.or.kr", "kca.go.kr", "comwel.or.kr")
def is_official(u):
    h = urlparse(u).hostname or ""
    if h == "support.apple.com": return True  # IT 글은 제조사 공식 지원 문서 허용
    return h.endswith(".go.kr") or h in ("korea.kr", "www.korea.kr") or any(h == o or h.endswith("." + o) for o in OFFICIAL)
def text_len(p):
    """본문 글자 수(공백 포함, 이미지·출처 제외)"""
    parts = []
    for b in p["blocks"]:
        if b[0] in ("p", "h", "quote", "note"): parts.append(b[1])
        elif b[0] in ("ul", "ol"): parts += b[1]
        elif b[0] == "table": parts += b[1] + [x for r in b[2] for x in r]
    return len(re.sub(r"<[^>]+>", "", " ".join(parts)))
OLD = {"data"} | {f"data{i}" for i in range(2, 10)}

for p in POSTS:
    n = text_len(p)
    if (sys.argv[1] if len(sys.argv) > 1 else "data") not in OLD and not 2000 <= n <= 4000:
        raise SystemExit(f'{p["dir"]}: 본문 {n}자 (2,000~4,000자 필요)')
    print(p["dir"], n, "자")
    if len(p["tags"].split()) > 5: raise SystemExit(f'{p["dir"]}: 태그는 핵심 5개 이하')
    if "link" in p: raise SystemExit(f'{p["dir"]}: link 필드 금지 (네이버는 따로 운영)')
    d = os.path.join(OUT, p["dir"]); os.makedirs(d, exist_ok=True)
    c = p["color"]; body = []; tcount = 0; imgs = []
    for b in p["blocks"]:
        k = b[0]
        if k == "img":
            if b[1]=="thumb": name=fn(p,"1-썸네일.png")
            elif b[1]=="info": name=fn(p,"2-요약이미지.png")
            else:
                pic=p["pics"][b[1]]; name=fn(p,pic["file"])
                jobs.append((os.path.join(d,name),1080,None,pic_html(p,pic)))
            body.append(ph(name, "(대표 이미지로 지정)" if b[1]=="thumb" else ""))
        elif k == "p": body.append(f'<p style="font-size:16px;line-height:1.9;margin:14px 0">{b[1]}</p>')
        elif k == "h": body.append(f'<h3 style="font-size:22px;font-weight:800;margin:40px 0 12px;padding-left:12px;border-left:5px solid {c}">{b[1]}</h3>')
        elif k == "quote": body.append(f'<p style="font-size:18px;font-weight:800;margin:18px 0;padding:18px 20px;background:#f2f4f6;text-align:center">{b[1]}</p>')
        elif k in ("ul","ol"):
            body.append(f'<{k} style="font-size:16px;line-height:1.9;margin:12px 0 12px 22px">'+"".join(f"<li>{x}</li>" for x in b[1])+f"</{k}>")
        elif k == "note": body.append(f'<p style="font-size:15px;line-height:1.8;color:#4e5968;margin:26px 0 10px">{b[1]}</p>')
        elif k == "table":
            tcount += 1; head, rows = b[1], b[2]
            t = '<table style="width:100%;border-collapse:collapse;margin:18px 0;font-size:15px">'
            t += "<tr>"+"".join(f'<th style="border:1px solid #d1d6db;background:#f2f4f6;padding:10px;text-align:center">{h}</th>' for h in head)+"</tr>"
            t += "".join("<tr>"+"".join(f'<td style="border:1px solid #d1d6db;padding:10px;text-align:center">{x}</td>' for x in r)+"</tr>" for r in rows)+"</table>"
            fname = fn(p, f"표{tcount}.png")
            body.append(t)
            jobs.append((os.path.join(d, fname), 1080, None, table_img_html(p, head, rows)))
        elif k == "link":
            raise SystemExit("네이버 원고에는 사이트 링크를 넣지 않습니다 (2026-12-20 사용자 결정: 네이버 블로그는 따로 운영)")
        elif k == "src":
            for t, u in b[2]:
                if not is_official(u): raise SystemExit(f"공식 기관 주소가 아님: {u}")
            body.append(f'<p style="font-size:16px;font-weight:800;margin:32px 0 6px">{b[1]}</p>' + "".join(f'<p style="font-size:15px;line-height:1.8;margin:4px 0"><a href="{u}">{t}</a></p>' for t, u in b[2]))
        elif k == "_oldlink":
            t, u = p["link"]
            body.append(f'<p style="font-size:17px;font-weight:800;margin:20px 0;padding:20px;background:{p["bg"]};border-radius:12px">👉 {t}<br><a href="{u}" style="color:{c}">{u}</a></p>')
    jobs.append((os.path.join(d, fn(p,"1-썸네일.png")), 1080, 1080, thumb_html(p)))
    jobs.append((os.path.join(d, fn(p,"2-요약이미지.png")), 1080, None, info_html(p)))
    page = f'''<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{H.escape(p["title"])}</title>
<style>body{{font-family:"Pretendard Variable",-apple-system,"Malgun Gothic",sans-serif;background:#f2f4f6;margin:0;padding:24px 16px;color:#191f28}}.wrap{{max-width:760px;margin:0 auto}}.guide{{background:#191f28;color:#fff;border-radius:14px;padding:20px 22px;font-size:14px;line-height:1.8}}.guide b{{color:#ffd43b}}.copy{{background:#fff;border:3px solid {c};border-radius:14px;padding:28px 26px;margin-top:18px}}.lab{{font-size:12px;font-weight:800;color:{c};margin-bottom:6px}}.box{{background:#fff;border-radius:14px;padding:16px 20px;margin-top:14px;font-size:15px}}</style></head><body><div class="wrap">
<div class="guide"><b>사용법</b> (이 검은 상자는 복사하지 마세요)<br>
1. 아래 <b>제목</b>을 네이버 제목 칸에 붙여 넣기<br>
2. 테두리 상자 <b>안쪽 글</b>만 마우스로 처음부터 끝까지 드래그 → Ctrl+C → 네이버 본문에 Ctrl+V (표·굵은 글씨가 같이 들어갑니다)<br>
3. 노란 점선 상자는 지우고 그 자리에 같은 폴더의 <b>이미지 파일</b>을 올리기 (파일 이름에 '1-썸네일'이 들어간 것은 대표 이미지로)<br>
4. 표가 붙여넣기로 깨지면 그 표를 지우고 같은 폴더의 <b>'표1', '표2'</b>가 들어간 이미지를 순서대로 넣기<br>
5. 맨 아래 <b>태그</b>를 태그 칸에 붙여 넣고, 카테고리 <b>{p["cat"]}</b>, 주제 <b>{p.get("ntopic","")}</b> 선택 후 발행</div>
{seo_box(p)}<div class="box"><div class="lab">제목</div>{H.escape(p["title"])}</div>
<div class="lab" style="margin-top:18px">▼ 아래 테두리 상자 안쪽만 복사 (이 줄은 복사하지 마세요)</div>
<div class="copy">
{"".join(body)}
</div>
<div class="box"><div class="lab">태그</div>{p["tags"]}</div>
</div></body></html>'''
    open(os.path.join(d, "원고.html"), "w").write(page)
import tempfile
json.dump(jobs, open(os.path.join(tempfile.gettempdir(), "naver-jobs.json"), "w"), ensure_ascii=False)
print(len(jobs), "images queued")
