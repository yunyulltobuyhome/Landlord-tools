export const SITE_URL = "https://golandlordtools.com";
export const SITE_NAME = "생활공식";
export const SITE_TAGLINE = "돈, IT, 살림을 숫자로 따져보는 생활 정보";
export const SITE_DESCRIPTION =
  "통장 관리, 연말정산, 컴퓨터·스마트폰 문제 해결, 이사와 집 관리까지. 숫자와 순서로 정리한 생활 정보 블로그입니다.";
export const CONTACT_EMAIL = "hello@golandlordtools.com";
export const ADSENSE_CLIENT = "ca-pub-6079116585044991";

export type CategoryKey = "money" | "it" | "life";

export const CATEGORIES: Record<
  CategoryKey,
  { name: string; short: string; desc: string; color: string }
> = {
  money: {
    name: "재테크",
    short: "돈",
    desc: "통장 관리, 저축, 세금처럼 월급쟁이가 매달 마주치는 돈 이야기.",
    color: "#1f7a5c",
  },
  it: {
    name: "IT·테크",
    short: "IT",
    desc: "컴퓨터, 스마트폰, 인터넷, 보안. 막혔을 때 확인할 순서 위주로 정리했습니다.",
    color: "#2b5fd9",
  },
  life: {
    name: "생활 꿀팁",
    short: "생활",
    desc: "청소, 이사, 계약처럼 집에서 생기는 문제를 순서대로 풀어봅니다.",
    color: "#b8661f",
  },
};
