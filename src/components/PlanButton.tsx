"use client";

import { CalendarPlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSaved, useTrips } from "@/lib/storage";
import { btnPrimary, btnSmall } from "@/lib/ui";

/** 이 여행지로 새 여행 계획을 만들고 내 여행 페이지로 이동합니다. */
export default function PlanButton({
  slug,
  small = false,
  className = "",
}: {
  slug: string;
  small?: boolean;
  className?: string;
}) {
  const router = useRouter();
  const { create } = useTrips();
  const { has, toggle } = useSaved();

  return (
    <button
      type="button"
      onClick={() => {
        if (!has(slug)) toggle(slug); // 계획을 세우면 찜 목록에도 넣어 둡니다
        const id = create(slug);
        router.push(`/my-trips?trip=${id}`);
      }}
      className={`${small ? btnSmall : btnPrimary} ${className}`}
    >
      <CalendarPlus aria-hidden="true" className={small ? "size-4" : "size-[18px]"} />
      여행 계획 만들기
    </button>
  );
}
