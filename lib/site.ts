export const SITE_URL = "https://lifegongsik.com";
export const SITE_NAME = "생활공식";
export const SITE_TAGLINE = "돈, IT, 살림을 숫자로 따져보는 생활 정보";
export const SITE_DESCRIPTION =
  "통장 관리, 연말정산, 달라지는 연금·대출·세금 제도, 컴퓨터·스마트폰 문제 해결, 이사와 집 관리까지. 숫자와 순서로 정리한 생활 정보 블로그입니다.";
export const CONTACT_EMAIL = "hello@lifegongsik.com";
export const ADSENSE_CLIENT = "ca-pub-6079116585044991";

export type CategoryKey = "money" | "policy" | "it" | "life";

export const CATEGORIES: Record<
  CategoryKey,
  { name: string; short: string; desc: string; long: string; color: string }
> = {
  money: {
    name: "재테크",
    short: "재테크",
    desc: "통장 관리, 저축, 세금처럼 월급쟁이가 매달 마주치는 돈 이야기.",
    long: "통장 쪼개기, 비상금, 적금·예금 이자 계산, 복리, 연말정산과 연금저축까지. 월급쟁이가 매달 마주치는 돈 문제를 숫자 예시와 계산표로 정리한 재테크 글 모음입니다.",
    color: "#1f7a5c",
  },
  policy: {
    name: "정책·제도",
    short: "제도",
    desc: "연금, 대출, 세금, 지원금처럼 바뀌는 제도를 내 돈 기준으로 풀어봅니다.",
    long: "국민연금·건강보험료 인상, 대출 규제와 정책 대출, 세법 개정, 새로 생기거나 바뀌는 지원금까지. 달라지는 제도가 내 월급과 생활에 어떤 차이를 만드는지 공식 발표를 바탕으로 계산해 보는 글 모음입니다.",
    color: "#6b4fd8",
  },
  it: {
    name: "IT·테크",
    short: "IT",
    desc: "컴퓨터, 스마트폰, 인터넷, 보안. 막혔을 때 확인할 순서 위주로 정리했습니다.",
    long: "느려진 컴퓨터와 와이파이, 스마트폰 용량·배터리, 계정 보안, 피싱 대응, 엑셀, 백업까지. 문제가 생겼을 때 확인할 순서를 단계별로 정리한 IT·테크 글 모음입니다.",
    color: "#2b5fd9",
  },
  life: {
    name: "생활 꿀팁",
    short: "생활",
    desc: "청소, 이사, 계약처럼 집에서 생기는 문제를 순서대로 풀어봅니다.",
    long: "세탁기 청소, 이사 체크리스트, 전월세 계약 전 확인, 겨울철 난방비·결로·동파·전열기구 안전까지. 집에서 생기는 문제를 순서대로 풀어보는 생활 꿀팁 글 모음입니다.",
    color: "#b8661f",
  },
};
