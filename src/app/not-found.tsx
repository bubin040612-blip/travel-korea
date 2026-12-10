import { Compass } from "lucide-react";
import Link from "next/link";
import { btnOutline, btnPrimary, container } from "@/lib/ui";

export default function NotFound() {
  return (
    <div className={`${container} py-28 text-center sm:py-36`}>
      <Compass aria-hidden="true" className="mx-auto size-10 text-muted" strokeWidth={1.5} />
      <p className="mt-6 text-sm font-semibold text-accent">404</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">길을 잃었어요</h1>
      <p className="mx-auto mt-4 max-w-md text-[17px] text-ink-soft">
        주소가 바뀌었거나 없는 페이지예요. 다른 여행지를 찾아볼까요?
      </p>
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        <Link href="/" className={btnPrimary}>
          홈으로
        </Link>
        <Link href="/destinations" className={btnOutline}>
          여행지 둘러보기
        </Link>
      </div>
    </div>
  );
}
