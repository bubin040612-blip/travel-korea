import type { Metadata } from "next";
import { Suspense } from "react";
import DestinationCard from "@/components/DestinationCard";
import Explorer from "@/components/Explorer";
import { DESTINATIONS } from "@/data/destinations";
import { container } from "@/lib/ui";

export const metadata: Metadata = {
  title: "여행지",
  description: "권역, 테마, 계절, 예산, 대중교통 접근성으로 국내 여행지 20곳을 찾아보세요.",
};

export default function DestinationsPage() {
  return (
    <div className={`${container} pt-12 sm:pt-16`}>
      <h1 className="text-3xl font-bold sm:text-4xl">여행지</h1>
      <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-soft">
        전국 {DESTINATIONS.length}곳의 여행지를 조건별로 찾아보세요. 마음에 드는 곳을 찜해 두면 내 여행에서 나란히 비교할 수
        있어요.
      </p>

      {/* 주소의 ?theme= 값을 읽는 부분만 브라우저에서 그려지고,
          그 전에는 전체 목록을 미리 만들어 둔 HTML로 보여 줍니다. */}
      <Suspense
        fallback={
          <div className="mt-8 grid gap-x-6 gap-y-10 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-3">
            {DESTINATIONS.map((d) => (
              <DestinationCard key={d.slug} destination={d} />
            ))}
          </div>
        }
      >
        <Explorer />
      </Suspense>
    </div>
  );
}
