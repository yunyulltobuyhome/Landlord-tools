import type { Metadata } from "next";
import Link from "next/link";
import Page from "@/components/Page";
import { pageMeta } from "@/lib/meta";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "블로그 소개와 운영 원칙",
  description: "생활공식이 어떤 글을 어떤 기준으로 쓰고 고치는지, 광고와 수익 구조는 어떻게 되는지 공개합니다.",
  path: "/about/",
});

export default function About() {
  return (
    <Page title="블로그 소개와 운영 원칙">
      <p>{SITE_NAME}은 돈, IT, 살림처럼 매일 마주치지만 정리된 설명을 찾기 어려운 주제를 다루는 블로그입니다. 막연한 조언 대신 숫자와 순서로 설명하는 것이 이 블로그의 방식입니다.</p>

      <h2>다루는 주제</h2>
      <ul>
        <li><Link href="/category/money/">재테크</Link>: 통장 관리, 비상금, 이자 계산, 복리, 연말정산, 연금저축과 신용점수</li>
        <li><Link href="/category/policy/">정책·제도</Link>: 국민연금·건강보험료 변경, 대출 제도, 세법 개정, 지원금처럼 달라지는 제도</li>
        <li><Link href="/category/it/">IT·테크</Link>: 컴퓨터·스마트폰 문제 해결, 와이파이, 계정 보안, 피싱 대응, 엑셀, 백업</li>
        <li><Link href="/category/life/">생활 꿀팁</Link>: 청소, 이사, 전월세 계약 전 확인, 겨울철 난방·결로·동파·안전</li>
      </ul>

      <h2>글을 쓰는 원칙</h2>
      <ul>
        <li><strong>공식 자료가 기준입니다.</strong> 세금, 금융, 법과 관련된 내용은 국세청, 금융감독원, 정부24 같은 공식 기관의 안내를 기준으로 정리하고, 글 끝에 참고할 공식 사이트를 적습니다.</li>
        <li><strong>숫자는 근거를 밝힙니다.</strong> 계산 예시는 가정한 값이라고 글 안에 표시하고, 계산 과정을 보여줍니다. 실제 결과는 개인 상황과 시기에 따라 다를 수 있습니다.</li>
        <li><strong>바뀌는 내용에는 기준일을 적습니다.</strong> 세율, 공제 한도, 소프트웨어 메뉴처럼 바뀌는 정보는 작성 시점을 표시합니다. 모든 글 아래에 작성 기준일이 있습니다.</li>
        <li><strong>모르는 것은 모른다고 씁니다.</strong> 확실하지 않은 수치는 단정하지 않고 확인할 곳을 안내합니다.</li>
        <li><strong>위험한 방법은 쓰지 않습니다.</strong> 안전에 영향을 주는 주제(전열기구, 세제 혼합, 자동차 점프 등)는 주의할 점을 먼저 적습니다.</li>
        <li><strong>투자·법률·세무 자문이 아닙니다.</strong> 일반적인 정보 제공을 목적으로 하며, 개별 상황은 전문가와 상담하셔야 합니다. 자세한 내용은 <Link href="/disclaimer/">이용 안내·면책</Link>을 참고하세요.</li>
      </ul>

      <h2>글이 만들어지는 과정</h2>
      <ol>
        <li>독자가 자주 마주치는 문제를 주제로 정합니다.</li>
        <li>공식 기관이 안내하는 제도 내용을 기준으로 핵심을 정리합니다.</li>
        <li>숫자가 필요한 내용은 계산해서 표와 도표로 만듭니다.</li>
        <li>제목과 본문에 있는 수치가 서로 맞는지, 위험하거나 단정적인 표현이 없는지 점검한 뒤 올립니다.</li>
        <li>제도가 바뀌거나 오류가 확인되면 글을 고칩니다.</li>
      </ol>

      <h2>오류 정정 방침</h2>
      <p>틀린 내용이 확인되면 가능한 한 빨리 본문을 고칩니다. 독자의 판단에 영향을 줄 만큼 중요한 오류라면 글 안에 정정 사실을 함께 밝힙니다. 오류를 발견하셨다면 글 제목, 틀렸다고 보는 부분, 근거가 되는 공식 자료를 함께 <Link href="/contact/">문의 페이지</Link>로 보내주세요. 현재까지 별도로 공지한 정정 내역은 없습니다.</p>

      <h2>광고와 수익</h2>
      <p>이 블로그는 Google 애드센스 광고로 운영비를 충당하려고 합니다. 광고는 Google이 선택해 노출하며 글의 내용과 결론에 영향을 주지 않습니다. 특정 금융상품, 보험, 제품의 가입을 유도하는 글은 쓰지 않으며, 제휴 수수료를 받는 링크도 없습니다. 이 방침이 바뀌면 이 페이지에 먼저 알리겠습니다.</p>

      <h2>문의</h2>
      <p>오류 제보, 정정 요청, 제휴·광고 문의: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </Page>
  );
}
