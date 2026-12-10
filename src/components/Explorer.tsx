"use client";

import { useSearchParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import DestinationCard from "@/components/DestinationCard";
import {
  BUDGET_LABELS,
  DESTINATIONS,
  REGIONS,
  SEASONS,
  THEME_EMOJI,
  THEMES,
  type Budget,
  type Region,
  type Season,
  type Theme,
} from "@/data/destinations";
import { rankDestinations } from "@/lib/quiz";
import { useHydrated, useQuizAnswers } from "@/lib/storage";
import { btnGhost, chip, input } from "@/lib/ui";

type Sort = "match" | "name" | "budget";

const isTheme = (v: string | null): v is Theme => THEMES.includes(v as Theme);

/** 여행지 목록 + 검색·필터·정렬 */
export default function Explorer() {
  const params = useSearchParams();
  const hydrated = useHydrated();
  const { answers } = useQuizAnswers();
  const quizDone = hydrated && answers !== null;

  // 홈의 "테마로 찾기"에서 넘어오면 ?theme=바다 처럼 값이 붙어 옵니다.
  const initialTheme = params.get("theme");
  const [query, setQuery] = useState("");
  const [regions, setRegions] = useState<Region[]>([]);
  const [themes, setThemes] = useState<Theme[]>(isTheme(initialTheme) ? [initialTheme] : []);
  const [season, setSeason] = useState<Season | null>(null);
  const [budget, setBudget] = useState<Budget | null>(null);
  const [transitOnly, setTransitOnly] = useState(false);
  const [sortChoice, setSortChoice] = useState<Sort | null>(params.get("sort") === "match" ? "match" : null);

  // 테스트를 했으면 기본 정렬은 취향순, 안 했으면 이름순
  const sort: Sort = sortChoice === "match" && !quizDone ? "name" : (sortChoice ?? (quizDone ? "match" : "name"));

  const scores = useMemo(
    () => (answers ? new Map(rankDestinations(answers).map((r) => [r.destination.slug, r.score])) : null),
    [answers],
  );

  const results = useMemo(() => {
    const q = query.replace(/\s/g, "");
    const list = DESTINATIONS.filter(
      (d) =>
        (!q || d.name.replace(/\s|·/g, "").includes(q) || d.tagline.replace(/\s/g, "").includes(q)) &&
        (regions.length === 0 || regions.includes(d.region)) &&
        (themes.length === 0 || themes.every((t) => d.themes.includes(t))) &&
        (!season || d.seasons.includes(season)) &&
        (!budget || d.budget <= budget) &&
        (!transitOnly || d.transit === 3),
    );
    return list.sort((a, b) => {
      if (sort === "match" && scores) return scores.get(b.slug)! - scores.get(a.slug)! || a.name.localeCompare(b.name, "ko");
      if (sort === "budget") return a.budget - b.budget || a.name.localeCompare(b.name, "ko");
      return a.name.localeCompare(b.name, "ko");
    });
  }, [query, regions, themes, season, budget, transitOnly, sort, scores]);

  const activeCount =
    regions.length + themes.length + (season ? 1 : 0) + (budget ? 1 : 0) + (transitOnly ? 1 : 0) + (query ? 1 : 0);

  function reset() {
    setQuery("");
    setRegions([]);
    setThemes([]);
    setSeason(null);
    setBudget(null);
    setTransitOnly(false);
  }

  const toggleIn = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <>
      <div className="mt-8 space-y-4 rounded-3xl border border-line bg-surface p-4 sm:p-6">
        <label className="block">
          <span className="sr-only">여행지 이름으로 검색</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="🔍  여행지 이름으로 검색 (예: 부산, 바다)"
            className={input}
          />
        </label>

        <FilterRow label="권역">
          {REGIONS.map((r) => (
            <button
              key={r}
              type="button"
              className={chip}
              aria-pressed={regions.includes(r)}
              onClick={() => setRegions(toggleIn(regions, r))}
            >
              {r}
            </button>
          ))}
        </FilterRow>

        <FilterRow label="테마" hint="모두 포함">
          {THEMES.map((t) => (
            <button
              key={t}
              type="button"
              className={chip}
              aria-pressed={themes.includes(t)}
              onClick={() => setThemes(toggleIn(themes, t))}
            >
              <span aria-hidden="true">{THEME_EMOJI[t]}</span>
              {t}
            </button>
          ))}
        </FilterRow>

        <FilterRow label="계절">
          {SEASONS.map((s) => (
            <button
              key={s}
              type="button"
              className={chip}
              aria-pressed={season === s}
              onClick={() => setSeason(season === s ? null : s)}
            >
              {s}
            </button>
          ))}
        </FilterRow>

        <FilterRow label="예산">
          {([1, 2] as Budget[]).map((b) => (
            <button
              key={b}
              type="button"
              className={chip}
              aria-pressed={budget === b}
              onClick={() => setBudget(budget === b ? null : b)}
            >
              💰 {b === 1 ? `${BUDGET_LABELS[1]}한 곳` : `${BUDGET_LABELS[2]} 이하`}
            </button>
          ))}
          <span className="mx-1 h-6 w-px shrink-0 bg-line" aria-hidden="true" />
          <button type="button" className={chip} aria-pressed={transitOnly} onClick={() => setTransitOnly(!transitOnly)}>
            🚆 대중교통 편리한 곳만
          </button>
        </FilterRow>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-bold" aria-live="polite">
          <span className="text-coral-ink">{results.length}</span>곳의 여행지
          {activeCount > 0 && (
            <button type="button" onClick={reset} className={`${btnGhost} ml-2`}>
              ↺ 조건 초기화
            </button>
          )}
        </p>
        <label className="flex items-center gap-2 text-sm font-semibold">
          정렬
          <select
            value={sort}
            onChange={(e) => setSortChoice(e.target.value as Sort)}
            className="rounded-full border border-line bg-surface px-3 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-coral"
          >
            <option value="match" disabled={!quizDone}>
              취향 매칭순{quizDone ? "" : " (테스트 필요)"}
            </option>
            <option value="name">이름순</option>
            <option value="budget">예산 낮은순</option>
          </select>
        </label>
      </div>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((d) => (
            <DestinationCard key={d.slug} destination={d} match={quizDone ? scores?.get(d.slug) : undefined} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-3xl border border-dashed border-line bg-surface px-6 py-16 text-center">
          <p className="text-5xl" aria-hidden="true">
            🧳
          </p>
          <p className="mt-4 text-lg font-black">조건에 맞는 여행지가 없어요</p>
          <p className="mt-1 text-muted">조건을 하나씩 줄여 보세요.</p>
          <button type="button" onClick={reset} className={`${btnGhost} mt-4 border border-line`}>
            ↺ 조건 초기화
          </button>
        </div>
      )}
    </>
  );
}

function FilterRow({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-3">
      <span className="w-12 shrink-0 text-sm font-black text-muted">
        {label}
        {hint && <span className="block text-[10px] font-semibold">{hint}</span>}
      </span>
      {/* 모바일에서는 가로로 밀어서 보기 */}
      <div className="no-scrollbar -mr-4 flex gap-2 overflow-x-auto pr-4 pb-1 sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0">
        {children}
      </div>
    </div>
  );
}
