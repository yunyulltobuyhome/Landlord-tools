import Link from "next/link";

export default function NotFound() {
  return (
    <div className="narrow pt-20">
      <h1 className="text-2xl font-bold">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3" style={{ color: "var(--sub)" }}>주소가 바뀌었거나 없어진 글일 수 있습니다.</p>
      <p className="mt-6"><Link href="/" className="font-bold">홈으로 가기</Link></p>
    </div>
  );
}
