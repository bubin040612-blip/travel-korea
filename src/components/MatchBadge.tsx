"use client";

import Link from "next/link";
import { DESTINATION_BY_SLUG } from "@/data/destinations";
import { scoreDestination } from "@/lib/quiz";
import { useHydrated, useQuizAnswers } from "@/lib/storage";

/** 취향 테스트를 했다면 이 여행지와의 매칭률을, 안 했다면 테스트 링크를 보여 줍니다. */
export default function MatchBadge({ slug }: { slug: string }) {
  const hydrated = useHydrated();
  const { answers } = useQuizAnswers();
  const d = DESTINATION_BY_SLUG.get(slug);

  if (!hydrated || !d) return null;

  if (!answers) {
    return (
      <Link href="/quiz" className="text-sm font-bold text-coral-ink underline-offset-4 hover:underline">
        🧭 취향 테스트 하고 매칭률 보기
      </Link>
    );
  }

  const { score, reasons } = scoreDestination(d, answers);
  return (
    <p className="flex flex-wrap items-center gap-2 text-sm">
      <span className="rounded-full bg-ink px-3 py-1.5 font-black text-white">내 취향과 {score}% 일치</span>
      {reasons.length > 0 && <span className="font-semibold text-muted">{reasons.slice(0, 3).join(" · ")}</span>}
    </p>
  );
}
