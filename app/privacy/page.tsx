import type { Metadata } from "next";
import Page from "@/components/Page";
import { pageMeta } from "@/lib/meta";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = pageMeta({ title: "개인정보처리방침", description: "수집하는 정보, 쿠키와 광고, 이용자의 선택권 안내.", path: "/privacy/" });

export default function Privacy() {
  return (
    <Page title="개인정보처리방침" updated="2026년 12월 9일">
      <p>{SITE_NAME}(이하 "블로그")은 이용자의 개인정보를 소중히 다루며 「개인정보 보호법」 등 관련 법령을 따릅니다.</p>
      <h2>1. 직접 수집하는 정보</h2>
      <p>블로그에는 회원가입과 뉴스레터 기능이 없으며 이용자의 이름·연락처를 수집하지 않습니다. 문의 메일을 보내시는 경우 답변을 위해 메일 주소와 내용이 일시적으로 보관되며, 처리가 끝나면 삭제합니다.</p>
      <h3>댓글·공감·조회수</h3>
      <ul>
        <li><strong>댓글을 쓸 때</strong> 닉네임, 댓글 내용, 비밀 댓글 여부, 작성 시각, 비밀번호를 저장합니다. 비밀번호는 원래 값을 알아볼 수 없도록 암호화(해시)해 저장하며, 운영자도 원래 비밀번호를 알 수 없습니다.</li>
        <li><strong>도배와 중복 공감을 막기 위해</strong> 접속 IP 주소를 그대로 저장하지 않고, 날마다 바뀌는 해시값으로 바꿔 저장합니다. 이 값으로는 IP 주소를 되돌려 알아낼 수 없습니다.</li>
        <li><strong>조회수</strong>는 글별 숫자만 저장하며 누가 읽었는지는 기록하지 않습니다.</li>
        <li>댓글은 작성자가 비밀번호로 삭제하거나 운영자가 삭제할 때까지 보관됩니다. 삭제를 원하지만 비밀번호를 잊었다면 문의 메일로 요청해 주세요.</li>
        <li>댓글에 이메일, 전화번호 같은 개인정보를 적지 마세요. 개인정보가 담긴 댓글은 운영자가 삭제할 수 있습니다.</li>
        <li>욕설, 광고, 타인의 권리를 침해하는 댓글은 예고 없이 삭제할 수 있습니다.</li>
      </ul>
      <p>댓글·공감·조회수 정보는 Cloudflare의 데이터베이스(D1)에 저장됩니다.</p>
      <h2>2. 자동으로 수집되는 정보와 쿠키</h2>
      <p>블로그를 이용하면 접속 기록(IP 주소, 브라우저 종류, 방문 페이지, 접속 시각 등)이 호스팅 서비스(Cloudflare)의 서버에 기록될 수 있습니다. 이는 서비스 제공과 보안 목적으로 사용됩니다.</p>
      <p>방문 통계는 Cloudflare Web Analytics로 집계합니다. 이 도구는 쿠키를 쓰지 않고 개인을 식별하지 않으며, 페이지별 방문 수, 유입 경로, 국가, 기기 종류 같은 합계 정보만 제공합니다.</p>
      <h2>3. 광고와 쿠키</h2>
      <p>블로그는 Google 애드센스를 통해 광고를 게재합니다. Google을 포함한 제3자 광고 사업자는 쿠키를 사용해 이용자가 이 사이트와 다른 사이트를 방문한 기록을 바탕으로 광고를 표시할 수 있습니다.</p>
      <ul>
        <li>이용자는 <a href="https://adssettings.google.com" rel="noopener noreferrer" target="_blank">Google 광고 설정</a>에서 맞춤 광고를 끌 수 있습니다.</li>
        <li><a href="https://policies.google.com/technologies/ads?hl=ko" rel="noopener noreferrer" target="_blank">Google의 광고 기술 및 쿠키 사용 안내</a>에서 자세한 내용을 볼 수 있습니다.</li>
        <li>브라우저 설정에서 쿠키 저장을 거부하거나 삭제할 수 있습니다. 다만 일부 기능이 제한될 수 있습니다.</li>
      </ul>
      <h2>4. 개인정보의 제3자 제공·위탁</h2>
      <p>블로그는 이용자의 개인정보를 제3자에게 판매하거나 제공하지 않습니다. 호스팅(Cloudflare)과 광고(Google)는 각 사의 개인정보 처리방침에 따라 정보를 처리합니다.</p>
      <h2>5. 이용자의 권리</h2>
      <p>이용자는 자신의 개인정보에 대해 열람, 정정, 삭제, 처리정지를 요청할 수 있습니다. 아래 연락처로 문의해 주세요.</p>
      <h2>6. 방침의 변경</h2>
      <p>이 방침이 바뀌면 이 페이지에 수정일과 함께 게시합니다.</p>
      <h2>7. 문의</h2>
      <p>개인정보 관련 문의: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
    </Page>
  );
}
