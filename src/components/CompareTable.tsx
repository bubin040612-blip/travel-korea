"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import PlanButton from "@/components/PlanButton";
import Postcard from "@/components/Postcard";
import { BUDGET_LABELS, DESTINATION_BY_SLUG, TRANSIT_LABELS, type Destination } from "@/data/destinations";
import { scoreDestination } from "@/lib/quiz";
import { useQuizAnswers } from "@/lib/storage";

/** 찜한 여행지 2~3곳을 표로 비교합니다. 가장 좋은 값에는 ★ 표시. */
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
    <div className="mt-6 overflow-x-auto rounded-3xl border border-line bg-surface">
      <table className="w-full min-w-[560px] border-collapse text-sm">
        <caption className="sr-only">선택한 여행지 비교표</caption>
        <thead>
          <tr>
            <th scope="col" className="w-28 p-4 text-left text-xs font-black text-muted">
              항목
            </th>
            {list.map((d) => (
              <th key={d.slug} scope="col" className="p-4 text-left align-bottom">
                <Header d={d} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-line">
              <th scope="row" className="p-4 text-left text-xs font-black text-muted">
                {row.label}
              </th>
              {row.cells.map((c, i) => (
                <td key={i} className={`p-4 font-semibold ${row.best?.[i] ? "bg-teal-soft text-teal-ink" : ""}`}>
                  {row.best?.[i] && (
                    <span aria-label="가장 좋음" className="mr-1">
                      ★
                    </span>
                  )}
                  {c}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-line">
            <th scope="row" className="p-4 text-left text-xs font-black text-muted">
              결정했다면
            </th>
            {list.map((d) => (
              <td key={d.slug} className="p-4">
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
    <Link href={`/destinations/${d.slug}`} className="group flex items-center gap-3">
      <Postcard destination={d} size="thumb" className="size-12 shrink-0 rounded-xl" />
      <span className="font-serif text-xl font-black group-hover:underline">{d.name}</span>
    </Link>
  );
}
