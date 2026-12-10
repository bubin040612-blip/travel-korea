"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import DestinationPhoto from "@/components/DestinationPhoto";
import PlanButton from "@/components/PlanButton";
import { BUDGET_LABELS, DESTINATION_BY_SLUG, TRANSIT_LABELS, type Destination } from "@/data/destinations";
import { scoreDestination } from "@/lib/quiz";
import { useQuizAnswers } from "@/lib/storage";

/** 찜한 여행지 2~3곳을 표로 비교합니다. 가장 좋은 값은 강조해서 보여 줍니다. */
export default function CompareTable({ slugs }: { slugs: string[] }) {
  const { answers } = useQuizAnswers();
  const list = slugs.map((s) => DESTINATION_BY_SLUG.get(s)!);
  const scores = answers ? list.map((d) => scoreDestination(d, answers).score) : null;

  const best = (values: number[], higherIsBetter: boolean) => {
    const target = higherIsBetter ? Math.max(...values) : Math.min(...values);
    return values.map((v) => v === target && values.some((x) => x !== target));
  };

  const rows: { label: string; cells: ReactNode[]; best?: boolean[] }[] = [
    ...(scores
      ? [{ label: "취향 매칭률", cells: scores.map((s) => `${s}%`), best: best(scores, true) }]
      : []),
    { label: "권역", cells: list.map((d) => d.region) },
    {
      label: "예산 수준",
      cells: list.map((d) => BUDGET_LABELS[d.budget]),
      best: best(
        list.map((d) => d.budget),
        false,
      ),
    },
    {
      label: "대중교통",
      cells: list.map((d) => TRANSIT_LABELS[d.transit]),
      best: best(
        list.map((d) => d.transit),
        true,
      ),
    },
    { label: "추천 계절", cells: list.map((d) => d.seasons.join(" · ")) },
    { label: "테마", cells: list.map((d) => d.themes.join(" · ")) },
    { label: "여행 속도", cells: list.map((d) => (d.pace === "여유" ? "여유롭게" : "알차게")) },
    { label: "대표 먹거리", cells: list.map((d) => d.foods.join(", ")) },
  ];

  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full min-w-[600px] table-fixed border-collapse text-[15px]">
        <caption className="sr-only">선택한 여행지 비교표. 가장 좋은 값은 굵게 표시됩니다.</caption>
        <thead>
          <tr>
            <th scope="col" className="w-32 pb-4 text-left align-bottom text-sm font-medium text-muted">
              항목
            </th>
            {list.map((d) => (
              <th key={d.slug} scope="col" className="px-4 pb-4 text-left align-bottom font-normal">
                <Header d={d} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-line">
              <th scope="row" className="py-4 pr-4 text-left text-sm font-medium text-muted">
                {row.label}
              </th>
              {row.cells.map((c, i) => (
                <td key={i} className={`px-4 py-4 ${row.best?.[i] ? "font-bold text-accent" : "text-ink-soft"}`}>
                  {c}
                  {row.best?.[i] && <span className="sr-only"> (가장 좋음)</span>}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-line">
            <th scope="row" className="py-4 pr-4 text-left text-sm font-medium text-muted">
              결정했다면
            </th>
            {list.map((d) => (
              <td key={d.slug} className="px-4 py-4">
                <PlanButton slug={d.slug} small />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}

function Header({ d }: { d: Destination }) {
  return (
    <Link href={`/destinations/${d.slug}`} className="group block">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-mist">
        <DestinationPhoto slug={d.slug} sizes="240px" decorative />
      </span>
      <span className="mt-3 block text-lg font-bold group-hover:underline">{d.name}</span>
    </Link>
  );
}
