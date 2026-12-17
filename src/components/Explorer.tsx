"use client";

import { RotateCcw, Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import DestinationCard from "@/components/DestinationCard";
import {
  DESTINATIONS,
  REGIONS,
  SEASONS,
  THEMES,
  type Budget,
  type Region,
  type Season,
  type Theme,
} from "@/data/destinations";
import { rankDestinations } from "@/lib/quiz";
import { useHydrated, useQuizAnswers } from "@/lib/storage";
import { btnText, chip, input } from "@/lib/ui";

type Sort = "match" | "name" | "budget";

const normalizeSearch = (value: string) => value.replace(/[\s·]/g, "");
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
    const q = normalizeSearch(query);
    const list = DESTINATIONS.filter(
      (d) =>
        (!q || normalizeSearch(d.name).includes(q) || normalizeSearch(d.tagline).includes(q) || d.themes.some((t) => t === q)) &&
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
      <div className="mt-8 border-y border-line py-6">
        <label className="relative block max-w-md">
          <span className="sr-only">여행지 검색</span>
          <Search aria-hidden="true" className="pointer-events-none absolute top-1/2 left-4 size-[18px] -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="여행지 이름이나 테마로 검색"
            className={`${input} pl-11`}
          />
        </label>

        <div className="mt-6 space-y-3">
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

          <FilterRow label="테마">
            {THEMES.map((t) => (
              <button
                key={t}
                type="button"
                className={chip}
                aria-pressed={themes.includes(t)}
                onClick={() => setThemes(toggleIn(themes, t))}
              >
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

          <FilterRow label="예산·교통">
            <button type="button" className={chip} aria-pressed={budget === 1} onClick={() => setBudget(budget === 1 ? null : 1)}>
              알뜰한 곳
            </button>
            <button type="button" className={chip} aria-pressed={budget === 2} onClick={() => setBudget(budget === 2 ? null : 2)}>
              예산 보통 이하
            </button>
            <button type="button" className={chip} aria-pressed={transitOnly} onClick={() => setTransitOnly(!transitOnly)}>
              대중교통이 편리한 곳
            </button>
          </FilterRow>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-[15px]" aria-live="polite">
          <span>
            여행지 <strong className="font-semibold">{results.length}</strong>곳
          </span>
          {activeCount > 0 && (
            <button type="button" onClick={reset} className={btnText}>
              <RotateCcw aria-hidden="true" className="size-3.5" />
              필터 초기화
            </button>
          )}
        </p>
        <label className="flex items-center gap-2 text-sm text-muted">
          <span className="sr-only">정렬</span>
          <select
            value={sort}
            onChange={(e) => setSortChoice(e.target.value as Sort)}
            className="h-10 rounded-lg border border-line bg-canvas px-3 text-base font-medium text-ink focus-visible:outline-2 focus-visible:outline-ink sm:text-sm"
          >
            <option value="match" disabled={!quizDone}>
              취향 매칭순{quizDone ? "" : " (테스트 후 가능)"}
            </option>
            <option value="name">이름순</option>
            <option value="budget">예산 낮은순</option>
          </select>
        </label>
      </div>

      {results.length > 0 ? (
        <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((d) => (
            <DestinationCard key={d.slug} destination={d} match={quizDone ? scores?.get(d.slug) : undefined} />
          ))}
        </div>
      ) : (
        <div className="mt-6 rounded-xl bg-mist px-6 py-20 text-center">
          <Search aria-hidden="true" className="mx-auto size-8 text-muted" strokeWidth={1.5} />
          <p className="mt-4 text-lg font-bold">조건에 맞는 여행지가 없어요</p>
          <p className="mt-1 text-muted">필터를 하나씩 줄여 보세요.</p>
          <button type="button" onClick={reset} className={`${btnText} mt-3 underline underline-offset-4`}>
            필터 초기화
          </button>
        </div>
      )}
    </>
  );
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex items-center gap-4">
      <span className="w-16 shrink-0 text-sm font-semibold text-ink-soft">{label}</span>
      {/* 모바일에서는 가로로 밀어서 보기 */}
      <div className="no-scrollbar -mr-5 flex gap-2 overflow-x-auto pr-5 sm:mr-0 sm:flex-wrap sm:overflow-visible sm:pr-0">
        {children}
      </div>
    </div>
  );
}
