"use client";

import { ArrowRight } from "lucide-react";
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
      <Link href="/quiz" className="-my-2 inline-flex items-center gap-1 py-2 text-sm font-medium text-muted hover:text-ink">
        취향 테스트로 나와 잘 맞는지 확인하기
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    );
  }

  const { score, reasons } = scoreDestination(d, answers);
  return (
    <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-sm">
      <span className="font-semibold">
        내 취향과 <span className="text-accent">{score}%</span> 일치
      </span>
      {reasons.length > 0 && <span className="text-muted">{reasons.slice(0, 3).join(" · ")}</span>}
    </p>
  );
}
