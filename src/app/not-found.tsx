import Link from "next/link";
import { btnAccent, btnSecondary } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center sm:px-6">
      <p className="text-6xl" aria-hidden="true">
        🧭
      </p>
      <h1 className="mt-6 font-serif text-4xl font-black">길을 잃었어요</h1>
      <p className="mt-3 text-lg text-ink-soft">주소가 바뀌었거나 없는 페이지예요. 다른 여행지를 찾아볼까요?</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className={btnAccent}>
          홈으로
        </Link>
        <Link href="/destinations" className={btnSecondary}>
          여행지 둘러보기
        </Link>
      </div>
    </div>
  );
}
