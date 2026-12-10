"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import CompareTable from "@/components/CompareTable";
import DestinationCard from "@/components/DestinationCard";
import TripPlanner from "@/components/TripPlanner";
import { DESTINATION_BY_SLUG } from "@/data/destinations";
import { useHydrated, useSaved, useTrips } from "@/lib/storage";
import { btnAccent, btnSecondary } from "@/lib/ui";

type Tab = "saved" | "plans";

export default function MyTrips() {
  const hydrated = useHydrated();

  // 저장된 데이터는 브라우저에만 있으므로, 브라우저에서 준비된 뒤에 그립니다.
  if (!hydrated) return <MyTripsSkeleton />;
  return <MyTripsContent />;
}

export function MyTripsSkeleton() {
  return (
    <div className="mt-8 animate-pulse space-y-4" aria-hidden="true">
      <div className="h-12 w-72 rounded-full bg-sand" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-80 rounded-3xl bg-sand" />
        ))}
      </div>
    </div>
  );
}

function MyTripsContent() {
  const { slugs } = useSaved();
  const { trips } = useTrips();
  const [tab, setTab] = useState<Tab>("saved");

  // "여행 계획 만들기"를 누르면 /my-trips?trip=새계획id 로 이동합니다.
  // 새 id가 들어오면 '여행 계획' 탭을 열고 그 계획으로 스크롤합니다.
  const focusTrip = useSearchParams().get("trip");
  const [seenTrip, setSeenTrip] = useState<string | null>(null);
  if (focusTrip !== seenTrip) {
    setSeenTrip(focusTrip);
    if (focusTrip) setTab("plans");
  }

  useEffect(() => {
    if (focusTrip) document.getElementById(focusTrip)?.scrollIntoView({ block: "start" });
  }, [focusTrip]);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "saved", label: "찜한 여행지", count: slugs.length },
    { id: "plans", label: "여행 계획", count: trips.length },
  ];

  return (
    <>
      <div role="tablist" aria-label="내 여행 보기" className="mt-8 inline-flex rounded-full border border-line bg-surface p-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => setTab(t.id)}
            className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-black text-muted transition focus-visible:outline-2 focus-visible:outline-coral aria-selected:bg-ink aria-selected:text-white"
          >
            {t.label}
            <span className="rounded-full bg-sand px-2 text-xs text-ink">{t.count}</span>
          </button>
        ))}
      </div>

      <div id={`panel-${tab}`} role="tabpanel" aria-labelledby={`tab-${tab}`} className="mt-8">
        {tab === "saved" ? <SavedPanel slugs={slugs} /> : <PlansPanel />}
      </div>
    </>
  );
}

/* ---------- 찜한 여행지 + 비교 ---------- */

const MAX_COMPARE = 3;

function SavedPanel({ slugs }: { slugs: string[] }) {
  const [picked, setPicked] = useState<string[]>([]);
  const selected = picked.filter((s) => slugs.includes(s)); // 찜 해제된 곳은 비교에서 빼기

  if (slugs.length === 0) {
    return (
      <Empty
        emoji="🤍"
        title="아직 찜한 여행지가 없어요"
        body="취향 테스트 결과나 여행지 목록에서 마음에 드는 곳의 🤍를 눌러 보세요."
      />
    );
  }

  function togglePick(slug: string) {
    setPicked((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length < MAX_COMPARE ? [...prev, slug] : prev,
    );
  }

  return (
    <>
      <div className="rounded-3xl bg-teal-soft px-5 py-4 text-sm font-semibold text-teal-ink">
        ⚖️ 비교하고 싶은 여행지를 <strong>2~{MAX_COMPARE}곳</strong> 고르면 아래에 비교표가 나와요. (
        {selected.length}/{MAX_COMPARE})
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {slugs.map((slug) => {
          const d = DESTINATION_BY_SLUG.get(slug)!;
          const isPicked = selected.includes(slug);
          const full = !isPicked && selected.length >= MAX_COMPARE;
          return (
            <div key={slug} className="flex flex-col gap-2">
              <DestinationCard destination={d} />
              <label
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-sm font-bold transition has-focus-visible:outline-2 has-focus-visible:outline-coral ${
                  isPicked ? "border-teal bg-teal text-white" : "border-line bg-surface hover:border-ink/30"
                } ${full ? "cursor-not-allowed opacity-50" : ""}`}
              >
                <input
                  type="checkbox"
                  className="sr-only"
                  checked={isPicked}
                  disabled={full}
                  onChange={() => togglePick(slug)}
                />
                {isPicked ? "✓ 비교에 추가됨" : `${d.name} 비교에 추가`}
              </label>
            </div>
          );
        })}
      </div>

      {selected.length >= 2 && (
        <section aria-labelledby="compare-title" className="animate-rise mt-12">
          <h2 id="compare-title" className="font-serif text-2xl font-black">
            한눈에 비교하기
          </h2>
          <CompareTable slugs={selected} />
        </section>
      )}
    </>
  );
}

/* ---------- 여행 계획 ---------- */

function PlansPanel() {
  const { trips } = useTrips();

  if (trips.length === 0) {
    return (
      <Empty
        emoji="🗓️"
        title="아직 여행 계획이 없어요"
        body="여행지 상세 페이지나 비교표에서 '여행 계획 만들기'를 누르면 예산 계산기와 준비물 체크리스트가 생겨요."
      />
    );
  }

  return (
    <div className="space-y-10">
      {trips.map((t) => (
        <TripPlanner key={t.id} trip={t} />
      ))}
    </div>
  );
}

function Empty({ emoji, title, body }: { emoji: string; title: string; body: string }) {
  return (
    <div className="rounded-3xl border border-dashed border-line bg-surface px-6 py-16 text-center">
      <p className="text-5xl" aria-hidden="true">
        {emoji}
      </p>
      <p className="mt-4 text-xl font-black">{title}</p>
      <p className="mx-auto mt-2 max-w-md text-muted">{body}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/quiz" className={btnAccent}>
          취향 테스트 하기
        </Link>
        <Link href="/destinations" className={btnSecondary}>
          여행지 둘러보기
        </Link>
      </div>
    </div>
  );
}
