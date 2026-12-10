import type { Metadata } from "next";
import { Suspense } from "react";
import DestinationCard from "@/components/DestinationCard";
import Explorer from "@/components/Explorer";
import { DESTINATIONS } from "@/data/destinations";
import { eyebrow } from "@/lib/ui";

export const metadata: Metadata = {
  title: "여행지 탐색",
  description: "권역, 테마, 계절, 예산, 대중교통 접근성으로 국내 여행지 20곳을 찾아보세요.",
};

export default function DestinationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
      <p className={eyebrow}>Destinations</p>
      <h1 className="mt-2 font-serif text-4xl font-black tracking-tight">여행지 탐색</h1>
      <p className="mt-3 max-w-xl text-ink-soft">
        조건을 골라 {DESTINATIONS.length}곳의 여행지를 좁혀 보세요. 마음에 드는 곳은 🤍를 눌러 찜해 두면 내 여행에서
        비교할 수 있어요.
      </p>

      {/* 주소의 ?theme= 값을 읽는 부분만 브라우저에서 그려지고,
          그 전에는 전체 목록을 미리 만들어 둔 HTML로 보여 줍니다. */}
      <Suspense
        fallback={
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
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
