"use client";

import { useMemo, useState } from "react";

const won = (n: number) => `${Math.round(n).toLocaleString("ko-KR")}원`;
const num = (s: string) => {
  const v = Number(String(s).replace(/[^0-9.]/g, ""));
  return Number.isFinite(v) ? v : 0;
};

function Box({ title, children, note }: { title: string; children: React.ReactNode; note?: string }) {
  return (
    <div className="not-prose my-8 p-5" style={{ background: "var(--surface)", borderRadius: 16 }}>
      <p className="font-bold text-[16px]">{title}</p>
      <div className="mt-4 grid gap-3">{children}</div>
      {note && <p className="mt-4 text-[13px] leading-relaxed" style={{ color: "var(--sub)" }}>{note}</p>}
    </div>
  );
}

function Field({ label, value, onChange, type = "text", suffix, hint }: { label: string; value: string; onChange: (v: string) => void; type?: string; suffix?: string; hint?: string }) {
  return (
    <label className="grid gap-1 text-[15px]">
      <span className="font-medium">{label}</span>
      <span className="flex items-center gap-2">
        <input
          type={type}
          inputMode={type === "text" ? "numeric" : undefined}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 text-[16px]"
          style={{ border: "1px solid var(--line)", borderRadius: 10, background: "#fff" }}
        />
        {suffix && <span className="shrink-0 text-sm" style={{ color: "var(--sub)" }}>{suffix}</span>}
      </span>
      {hint && <span className="text-[13px]" style={{ color: "var(--sub)" }}>{hint}</span>}
    </label>
  );
}

function Result({ rows }: { rows: [string, string, boolean?][] }) {
  return (
    <div className="mt-2 p-4 grid gap-1" style={{ background: "#fff", borderRadius: 12, border: "1px solid var(--line)" }} aria-live="polite">
      {rows.map(([k, v, strong]) => (
        <p key={k} className="flex justify-between gap-4 text-[15px]">
          <span style={{ color: "var(--sub)" }}>{k}</span>
          <span className={strong ? "font-bold text-[18px]" : "font-medium"} style={strong ? { color: "var(--accent)" } : undefined}>{v}</span>
        </p>
      ))}
    </div>
  );
}

const dayMs = 86400000;
const parseDate = (s: string) => {
  const d = new Date(s + "T00:00:00Z");
  return Number.isNaN(d.getTime()) ? null : d;
};

/** 퇴직금: 1일 평균임금 × 30 × 재직일수 / 365 */
function Severance() {
  const [start, setStart] = useState("2023-01-02");
  const [end, setEnd] = useState("2026-01-02");
  const [wage, setWage] = useState("9,000,000");
  const [bonus, setBonus] = useState("0");
  const [leave, setLeave] = useState("0");
  const r = useMemo(() => {
    const s = parseDate(start), e = parseDate(end);
    if (!s || !e || e <= s) return null;
    const days = Math.round((e.getTime() - s.getTime()) / dayMs);
    const p = new Date(e); p.setUTCMonth(p.getUTCMonth() - 3);
    const d3 = Math.round((e.getTime() - p.getTime()) / dayMs);
    const total3 = num(wage) + num(bonus) * 3 / 12 + num(leave) * 3 / 12;
    const avg = total3 / d3;
    return { days, d3, avg, pay: days >= 365 ? avg * 30 * days / 365 : 0 };
  }, [start, end, wage, bonus, leave]);
  return (
    <Box title="퇴직금 계산기" note="법정 산식(1일 평균임금 × 30일 × 재직일수 ÷ 365)으로 계산한 세전 추정액입니다. 평균임금이 통상임금보다 적으면 통상임금으로 계산하며, 퇴직연금(DC형 등) 가입자는 운용 결과에 따라 금액이 다릅니다. 퇴직소득세는 반영하지 않았습니다.">
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="입사일" type="date" value={start} onChange={setStart} />
        <Field label="퇴사일" type="date" value={end} onChange={setEnd} hint="마지막 근무일의 다음 날" />
      </div>
      <Field label="퇴사 전 3개월 임금 총액(세전)" value={wage} onChange={setWage} suffix="원" hint="기본급과 매달 받는 수당의 3개월 합계" />
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="연간 상여금" value={bonus} onChange={setBonus} suffix="원" />
        <Field label="연차수당(연간)" value={leave} onChange={setLeave} suffix="원" />
      </div>
      {r ? (
        <Result rows={[
          ["재직일수", `${r.days.toLocaleString("ko-KR")}일`],
          ["3개월 기간 일수", `${r.d3}일`],
          ["1일 평균임금", won(r.avg)],
          [r.days >= 365 ? "예상 퇴직금" : "재직 1년 미만: 법정 퇴직금 없음", won(r.pay), true],
        ]} />
      ) : <p className="text-sm" style={{ color: "#c0392b" }}>퇴사일이 입사일보다 뒤여야 합니다.</p>}
    </Box>
  );
}

/** 주휴수당: (주 소정근로시간 ÷ 40) × 8 × 시급, 주 40시간 초과분은 8시간으로 상한 */
function WeeklyHoliday() {
  const [wage, setWage] = useState("10,320");
  const [hours, setHours] = useState("20");
  const r = useMemo(() => {
    const w = num(wage), h = num(hours);
    const eligible = h >= 15;
    const hh = eligible ? Math.min(h, 40) / 40 * 8 : 0;
    const weekPay = hh * w;
    const monthHours = (Math.min(h, 40) + hh) * 365 / 7 / 12;
    return { eligible, hh, weekPay, monthPay: weekPay * 365 / 7 / 12, monthHours, monthTotal: monthHours * w };
  }, [wage, hours]);
  return (
    <Box title="주휴수당 계산기" note="1주 소정근로시간 15시간 이상이고 그 주의 소정근로일을 개근한 경우를 가정했습니다. 월 환산은 한 달을 평균 4.345주(365÷7÷12)로 계산합니다. 주 40시간을 넘는 연장근로는 가산수당이 따로 붙으므로 월 환산에서 제외했습니다. 2026년 최저시급은 10,320원(고용노동부 고시)입니다.">
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="시급" value={wage} onChange={setWage} suffix="원" />
        <Field label="1주 소정근로시간" value={hours} onChange={setHours} suffix="시간" />
      </div>
      <Result rows={r.eligible ? [
        ["주휴시간(1주)", `${r.hh.toFixed(1)}시간`],
        ["1주 주휴수당", won(r.weekPay), true],
        ["월 평균 주휴수당", won(r.monthPay)],
        ["주휴 포함 월 환산 시간", `${r.monthHours.toFixed(1)}시간`],
        ["주휴 포함 월 예상 급여(세전)", won(r.monthTotal)],
      ] : [["주 15시간 미만", "주휴수당 대상 아님", true]]} />
    </Box>
  );
}

/** 사업소득 원천징수: 2027년 지급분부터 소득세 2%(일부 3%) + 지방소득세 10% (각 10원 미만 절사) */
function Withholding33() {
  const [mode, setMode] = useState<"gross" | "net">("gross");
  const [pct, setPct] = useState<2 | 3>(2);
  const [amount, setAmount] = useState("1,000,000");
  const r = useMemo(() => {
    const a = num(amount);
    const calc = (gross: number) => {
      const tax = Math.floor(Math.round(gross * pct) / 100 / 10) * 10;
      const local = Math.floor(tax * 0.1 / 10) * 10;
      return { gross, tax, local, net: gross - tax - local };
    };
    if (mode === "gross") return calc(a);
    let g = Math.max(0, Math.floor(a / (1 - pct * 0.011)) - 20);
    while (calc(g).net < a) g += 1;
    return calc(g);
  }, [mode, pct, amount]);
  return (
    <Box title="원천징수 계산기 (프리랜서 2.2%·3.3%)" note="2027년 1월 1일 이후 지급분은 소득세 2%, 2026년 지급분과 의료보건 용역·보험모집인 등은 3%로 계산합니다. 지방소득세는 소득세의 10%이고 각 세액의 10원 미만은 절사했습니다. 최종 세금은 다음 해 5월 종합소득세 신고로 정산됩니다.">
      <div className="flex gap-2 text-[14px]">
        {([2, 3] as const).map((p) => (
          <button key={p} type="button" onClick={() => setPct(p)} aria-pressed={pct === p} className="px-3 py-1.5 font-medium"
            style={{ borderRadius: 999, border: "1px solid var(--line)", background: pct === p ? "var(--ink)" : "#fff", color: pct === p ? "#fff" : "var(--ink)" }}>
            {p === 2 ? "2.2% (2027년부터)" : "3.3% (2026년까지·일부 직종)"}
          </button>
        ))}
      </div>
      <div className="flex gap-2 text-[14px]">
        {(["gross", "net"] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} className="px-3 py-1.5 font-medium"
            style={{ borderRadius: 999, border: "1px solid var(--line)", background: mode === m ? "var(--ink)" : "#fff", color: mode === m ? "#fff" : "var(--ink)" }}>
            {m === "gross" ? "지급액 → 실수령액" : "실수령액 → 지급액"}
          </button>
        ))}
      </div>
      <Field label={mode === "gross" ? "세전 지급액" : "받고 싶은 실수령액"} value={amount} onChange={setAmount} suffix="원" />
      <Result rows={[
        ["세전 지급액", won(r.gross), mode === "net"],
        [`소득세(${pct}%)`, won(r.tax)],
        [`지방소득세(${(pct / 10).toFixed(1)}%)`, won(r.local)],
        ["실수령액", won(r.net), mode === "gross"],
      ]} />
    </Box>
  );
}

/** 예금(거치식)·적금(정액 적립식) 단리 이자 */
function Interest() {
  const [kind, setKind] = useState<"deposit" | "savings">("savings");
  const [amount, setAmount] = useState("1,000,000");
  const [rate, setRate] = useState("5");
  const [months, setMonths] = useState("12");
  const [tax, setTax] = useState("15.4");
  const r = useMemo(() => {
    const a = num(amount), y = num(rate) / 100, m = Math.max(0, Math.round(num(months)));
    const principal = kind === "deposit" ? a : a * m;
    const interest = kind === "deposit" ? a * y * m / 12 : a * y / 12 * (m * (m + 1) / 2);
    const t = Math.floor(interest * num(tax) / 100 / 10) * 10;
    return { principal, interest, t, net: principal + interest - t };
  }, [kind, amount, rate, months, tax]);
  return (
    <Box title="예금·적금 이자 계산기 (단리)" note="세전 연이율 기준 단리 계산입니다. 적금은 매달 같은 금액을 넣는 정액 적립식으로 가정했고, 실제 상품은 월복리·우대금리·납입일에 따라 다를 수 있습니다. 일반과세는 15.4%, 비과세 상품은 0을 입력하세요.">
      <div className="flex gap-2 text-[14px]">
        {(["savings", "deposit"] as const).map((k) => (
          <button key={k} type="button" onClick={() => setKind(k)} className="px-3 py-1.5 font-medium"
            style={{ borderRadius: 999, border: "1px solid var(--line)", background: kind === k ? "var(--ink)" : "#fff", color: kind === k ? "#fff" : "var(--ink)" }}>
            {k === "savings" ? "적금(매달 납입)" : "예금(목돈 예치)"}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label={kind === "savings" ? "월 납입액" : "예치 금액"} value={amount} onChange={setAmount} suffix="원" />
        <Field label="연 이율(세전)" value={rate} onChange={setRate} suffix="%" />
        <Field label="기간" value={months} onChange={setMonths} suffix="개월" />
        <Field label="이자 과세율" value={tax} onChange={setTax} suffix="%" />
      </div>
      <Result rows={[
        ["원금 합계", won(r.principal)],
        ["세전 이자", won(r.interest)],
        ["세금", won(r.t)],
        ["세후 이자", won(r.interest - r.t), true],
        ["만기 수령액", won(r.net)],
      ]} />
    </Box>
  );
}

/** 부가가치세 10%: 공급가액 ↔ 합계금액 */
function Vat() {
  const [mode, setMode] = useState<"supply" | "total">("supply");
  const [amount, setAmount] = useState("1,000,000");
  const r = useMemo(() => {
    const a = num(amount);
    if (mode === "supply") { const v = Math.floor(a * 0.1); return { supply: a, vat: v, total: a + v }; }
    const s = Math.round(a / 1.1); return { supply: s, vat: a - s, total: a };
  }, [mode, amount]);
  return (
    <Box title="부가세 계산기 (10%)" note="일반과세 기준으로 부가가치세율 10%를 적용했습니다. 공급가액에서 계산할 때는 원 단위 미만을 버리고, 합계금액에서 거꾸로 계산할 때는 반올림해 1원 차이가 날 수 있습니다. 간이과세자는 업종별 부가가치율이 따로 적용됩니다.">
      <div className="flex gap-2 text-[14px]">
        {(["supply", "total"] as const).map((m) => (
          <button key={m} type="button" onClick={() => setMode(m)} className="px-3 py-1.5 font-medium"
            style={{ borderRadius: 999, border: "1px solid var(--line)", background: mode === m ? "var(--ink)" : "#fff", color: mode === m ? "#fff" : "var(--ink)" }}>
            {m === "supply" ? "공급가액 → 합계" : "합계 → 공급가액"}
          </button>
        ))}
      </div>
      <Field label={mode === "supply" ? "공급가액" : "부가세 포함 합계금액"} value={amount} onChange={setAmount} suffix="원" />
      <Result rows={[
        ["공급가액", won(r.supply), mode === "total"],
        ["부가세(10%)", won(r.vat)],
        ["합계금액", won(r.total), mode === "supply"],
      ]} />
    </Box>
  );
}

/** 연차: 근로기준법 제60조 (입사일 기준, 5인 이상 사업장) */
function AnnualLeave() {
  const [start, setStart] = useState("2022-03-02");
  const [base, setBase] = useState("2026-12-08");
  const r = useMemo(() => {
    const s = parseDate(start), b = parseDate(base);
    if (!s || !b || b < s) return null;
    let years = b.getUTCFullYear() - s.getUTCFullYear();
    const anniv = new Date(s); anniv.setUTCFullYear(s.getUTCFullYear() + years);
    if (anniv > b) years -= 1;
    let months = (b.getUTCFullYear() - s.getUTCFullYear()) * 12 + (b.getUTCMonth() - s.getUTCMonth());
    if (b.getUTCDate() < s.getUTCDate()) months -= 1;
    const leave = years < 1 ? Math.min(11, Math.max(0, months)) : Math.min(25, 15 + Math.floor((years - 1) / 2));
    return { years, months, leave };
  }, [start, base]);
  return (
    <Box title="연차 계산기 (입사일 기준)" note="근로기준법 제60조 기준입니다. 1년 미만은 1개월 개근마다 1일(최대 11일), 1년 이상 근무하고 80% 이상 출근하면 15일, 3년차부터 2년마다 1일씩 늘어 최대 25일입니다. 상시 근로자 5명 미만 사업장은 연차 규정이 적용되지 않으며, 회계연도 기준으로 운영하는 회사는 결과가 다를 수 있습니다.">
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="입사일" type="date" value={start} onChange={setStart} />
        <Field label="기준일" type="date" value={base} onChange={setBase} hint="연차를 확인할 날짜" />
      </div>
      {r ? (
        <Result rows={[
          ["근속기간", r.years >= 1 ? `${r.years}년` : `${r.months}개월`],
          [r.years >= 1 ? "이번 연도 발생 연차" : "지금까지 발생한 월차형 연차(개근 가정)", `${r.leave}일`, true],
        ]} />
      ) : <p className="text-sm" style={{ color: "#c0392b" }}>기준일이 입사일보다 뒤여야 합니다.</p>}
    </Box>
  );
}

/** 날짜 계산: 두 날짜 사이 일수, D-day */
function Days() {
  const [from, setFrom] = useState("2026-12-08");
  const [to, setTo] = useState("2027-01-01");
  const [inclusive, setInclusive] = useState(false);
  const r = useMemo(() => {
    const a = parseDate(from), b = parseDate(to);
    if (!a || !b) return null;
    const diff = Math.round((b.getTime() - a.getTime()) / dayMs);
    return { diff, shown: diff + (inclusive ? (diff >= 0 ? 1 : -1) : 0), weeks: Math.floor(Math.abs(diff) / 7), rest: Math.abs(diff) % 7 };
  }, [from, to, inclusive]);
  return (
    <Box title="날짜 계산기 (며칠 남았나 · D-day)" note="달력 기준으로 두 날짜 사이의 일수를 셉니다. '시작일 포함'을 켜면 첫날을 1일로 셉니다(근무일수·복용일수 등). 영업일(주말·공휴일 제외)은 계산하지 않습니다.">
      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="시작일 (오늘)" type="date" value={from} onChange={setFrom} />
        <Field label="목표일" type="date" value={to} onChange={setTo} />
      </div>
      <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={inclusive} onChange={(e) => setInclusive(e.target.checked)} /> 시작일 포함해서 세기</label>
      {r && (
        <Result rows={[
          ["D-day", r.diff > 0 ? `D-${r.diff}` : r.diff === 0 ? "D-day" : `D+${-r.diff}`, true],
          [inclusive ? "기간 (시작일 포함)" : "두 날짜 사이", `${Math.abs(r.shown).toLocaleString("ko-KR")}일`],
          ["주 단위로", `${r.weeks}주 ${r.rest}일`],
        ]} />
      )}
    </Box>
  );
}

const MAP: Record<string, () => JSX.Element> = {
  severance: Severance,
  "weekly-holiday": WeeklyHoliday,
  "withholding-33": Withholding33,
  interest: Interest,
  vat: Vat,
  "annual-leave": AnnualLeave,
  days: Days,
};

export default function Calculator({ name }: { name: string }) {
  const C = MAP[name];
  return C ? <C /> : null;
}
