import type { Metadata } from "next";
import { Suspense } from "react";
import MyTrips, { MyTripsSkeleton } from "@/components/MyTrips";
import { container } from "@/lib/ui";

export const metadata: Metadata = {
  title: "내 여행",
  description: "찜한 여행지를 비교하고, 예산 계산기와 준비물 체크리스트로 여행 계획을 세워 보세요.",
};

export default function MyTripsPage() {
  return (
    <div className={`${container} pt-12 sm:pt-16`}>
      <h1 className="text-3xl font-bold sm:text-4xl">내 여행</h1>
      <p className="mt-3 max-w-xl text-[17px] leading-relaxed text-ink-soft">
        찜한 여행지를 나란히 비교하고, 마음을 정했다면 예산과 준비물까지 정리해 보세요.
      </p>
      {/* 주소의 ?trip= 값을 읽는 부분이라 Suspense로 감쌉니다. */}
      <Suspense fallback={<MyTripsSkeleton />}>
        <MyTrips />
      </Suspense>
    </div>
  );
}
