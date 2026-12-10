import type { Metadata } from "next";
import { Suspense } from "react";
import MyTrips, { MyTripsSkeleton } from "@/components/MyTrips";
import { eyebrow } from "@/lib/ui";

export const metadata: Metadata = {
  title: "내 여행",
  description: "찜한 여행지를 비교하고, 예산 계산기와 준비물 체크리스트로 여행 계획을 세워 보세요.",
};

export default function MyTripsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
      <p className={eyebrow}>My trips</p>
      <h1 className="mt-2 font-serif text-4xl font-black tracking-tight">내 여행</h1>
      <p className="mt-3 max-w-xl text-ink-soft">
        찜한 여행지를 나란히 비교하고, 마음을 정했다면 예산과 준비물까지 정리해 보세요.
      </p>
      {/* 주소의 ?trip= 값을 읽는 부분이라 Suspense로 감쌉니다. */}
      <Suspense fallback={<MyTripsSkeleton />}>
        <MyTrips />
      </Suspense>
    </div>
  );
}
