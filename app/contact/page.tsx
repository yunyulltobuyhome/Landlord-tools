import type { Metadata } from "next";
import Page from "@/components/Page";
import { pageMeta } from "@/lib/meta";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "문의하기", description: "글 오류 제보와 문의 방법 안내.", path: "/contact/" });

export default function Contact() {
  return (
    <Page title="문의하기">
      <p>글의 오류 제보, 정정 요청, 제휴·광고 문의는 아래 메일로 보내주세요.</p>
      <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
      <p>오류 제보를 보낼 때 글 제목과 틀렸다고 보는 부분, 근거 자료(공식 페이지 주소 등)를 함께 적어주시면 확인이 빨라집니다. 개별 상황에 대한 투자·세무·법률 상담은 드릴 수 없습니다.</p>
    </Page>
  );
}
