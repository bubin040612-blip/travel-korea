"use client";

import Link from "next/link";
import { Fragment, type ReactNode } from "react";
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

  rows.push({
    label: "결정했다면",
    cells: list.map((d) => (
      // 휴대폰에서는 칸이 좁으므로 버튼을 칸 너비에 맞추고 글자가 줄바꿈되도록 합니다.
      <PlanButton
        key={d.slug}
        slug={d.slug}
        small
        className="max-sm:h-auto max-sm:min-h-9 max-sm:w-full max-sm:px-2 max-sm:py-1.5 max-sm:whitespace-normal"
      />
    )),
  });

  // 휴대폰에서는 항목 이름 칸을 없애고 각 항목 이름을 값 위에 한 줄로 따로 보여 줍니다.
  // 그래야 2~3곳이 가로 스크롤 없이 한 화면에 나란히 들어갑니다.
  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full table-fixed border-collapse text-[15px] sm:min-w-[600px]">
        <caption className="sr-only">선택한 여행지 비교표. 가장 좋은 값은 굵게 표시됩니다.</caption>
        <thead>
          <tr>
            <th scope="col" className="hidden w-32 pb-4 text-left align-bottom text-sm font-medium text-muted sm:table-cell">
              항목
            </th>
            {list.map((d) => (
              <th key={d.slug} scope="col" className="px-1.5 pb-4 text-left align-bottom font-normal sm:px-4">
                <Header d={d} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <Fragment key={row.label}>
              <tr className="border-t border-line sm:hidden">
                <th colSpan={list.length} className="px-1.5 pt-4 text-left text-sm font-medium text-muted">
                  {row.label}
                </th>
              </tr>
              <tr className="sm:border-t sm:border-line">
                <th scope="row" className="hidden py-4 pr-4 text-left text-sm font-medium text-muted sm:table-cell">
                  {row.label}
                </th>
                {row.cells.map((c, i) => (
                  <td
                    key={i}
                    className={`px-1.5 pt-1.5 pb-4 align-top sm:px-4 sm:py-4 sm:align-middle ${row.best?.[i] ? "font-bold text-accent" : "text-ink-soft"}`}
                  >
                    {c}
                    {row.best?.[i] && <span className="sr-only"> (가장 좋음)</span>}
                  </td>
                ))}
              </tr>
            </Fragment>
          ))}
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
