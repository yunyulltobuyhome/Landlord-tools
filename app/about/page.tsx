import type { Metadata } from "next";
import Page from "@/components/Page";
import { pageMeta } from "@/lib/meta";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "블로그 소개", description: `${SITE_NAME}이 어떤 글을 어떤 기준으로 쓰는지 소개합니다.`, path: "/about/" });

export default function About() {
  return (
    <Page title="블로그 소개">
      <p>{SITE_NAME}은 돈, IT, 살림처럼 매일 마주치지만 정리된 설명을 찾기 어려운 주제를 다루는 블로그입니다.</p>
      <h2>다루는 주제</h2>
      <ul>
        <li><strong>재테크</strong>: 통장 관리, 비상금, 복리, 연말정산처럼 월급쟁이가 매달 쓰는 돈 이야기</li>
        <li><strong>IT·테크</strong>: 컴퓨터와 스마트폰 문제 해결, 계정 보안, 피싱 대응</li>
        <li><strong>생활 꿀팁</strong>: 청소, 이사, 전월세 계약 전 확인 사항</li>
      </ul>
      <h2>글을 쓰는 기준</h2>
      <ul>
        <li>"좋다/나쁘다"보다 숫자와 순서로 설명합니다. 계산 예시는 가정한 값이며, 글 안에 가정이라고 밝힙니다.</li>
        <li>세율, 한도, 제도처럼 바뀌는 내용은 확인할 공식 창구를 함께 적습니다.</li>
        <li>특정 금융상품이나 제품을 팔기 위한 글은 쓰지 않습니다.</li>
        <li>틀린 내용이 있으면 고칩니다. 제보는 아래 메일로 보내주세요.</li>
      </ul>
      <h2>운영 방식</h2>
      <p>글은 직접 자료를 확인하고 정리해 작성하며, 광고(Google 애드센스)로 운영비를 충당합니다. 광고가 글의 내용에 영향을 주지 않습니다.</p>
      <p>문의: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </Page>
  );
}
