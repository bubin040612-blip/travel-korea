"use client";

import { ArrowLeft, ArrowRight, Check, Info, RotateCcw } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import DestinationCard from "@/components/DestinationCard";
import DestinationPhoto from "@/components/DestinationPhoto";
import SaveButton from "@/components/SaveButton";
import { QUESTIONS, rankDestinations, type Answers, type MatchResult, type Question } from "@/lib/quiz";
import { useHydrated, useQuizAnswers } from "@/lib/storage";
import { btnOutline, btnPrimary, btnText } from "@/lib/ui";

type Draft = Partial<Answers>;

/** 취향 테스트 전체 흐름: 시작 화면 → 질문 7개 → 결과 */
export default function QuizFlow() {
  const hydrated = useHydrated();
  const { answers: saved, save, clear } = useQuizAnswers();
  const [step, setStep] = useState<number | null>(null); // null = 시작 화면
  const [draft, setDraft] = useState<Draft>({});

  // 화면이 바뀔 때마다 맨 위로 올립니다. 그대로 두면 휴대폰에서 진행 표시와 질문이 화면 위로 가려집니다.
  function goTo(next: number | null) {
    setStep(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // 테스트를 진행 중이 아니고 저장된 답변이 있으면 결과를 보여 줍니다.
  if (step === null && hydrated && saved) {
    return (
      <Results
        answers={saved}
        onRetake={() => {
          clear();
          setDraft({});
          goTo(0);
        }}
      />
    );
  }

  if (step === null) {
    return <Intro onStart={() => goTo(0)} />;
  }

  const question = QUESTIONS[step];
  const total = QUESTIONS.length;

  function choose(value: Answers[keyof Answers]) {
    const next = { ...draft, [question.key]: value };
    setDraft(next);
    if (step! + 1 < total) {
      goTo(step! + 1);
    } else {
      save(next as Answers); // 마지막 질문 → 저장하면 결과 화면으로
      goTo(null);
    }
  }

  return (
    <section aria-labelledby="question-title" className="mx-auto max-w-3xl">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => goTo(step === 0 ? null : step - 1)}
          className={`${btnText} -ml-2`}
        >
          <ArrowLeft aria-hidden="true" className="size-4" />
          이전
        </button>
        <span className="text-sm text-muted tabular-nums">
          <span className="font-semibold text-ink">{step + 1}</span> / {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="테스트 진행률"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step + 1}
        className="mt-3 h-1 overflow-hidden rounded-full bg-line"
      >
        <div className="h-full bg-ink transition-all duration-500" style={{ width: `${((step + 1) / total) * 100}%` }} />
      </div>

      <div key={step} className="animate-fade-up">
        <h1 id="question-title" className="mt-12 text-3xl font-bold sm:text-4xl">
          {question.title}
        </h1>
        <Options question={question} selected={draft[question.key]} onChoose={choose} />
      </div>
    </section>
  );
}

/* ---------- 보기 ---------- */

function Options({
  question,
  selected,
  onChoose,
}: {
  question: Question;
  selected: Answers[keyof Answers] | undefined;
  onChoose: (v: Answers[keyof Answers]) => void;
}) {
  const withPhotos = question.options.every((o) => o.photo);

  // 풍경·관심사 질문은 사진 카드로 보여 줍니다.
  if (withPhotos) {
    return (
      <div role="group" aria-labelledby="question-title" className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {question.options.map((o) => (
          <button
            key={String(o.value)}
            type="button"
            aria-pressed={selected === o.value}
            onClick={() => onChoose(o.value)}
            className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-mist text-left text-white ring-ink ring-offset-2 transition focus-visible:outline-none focus-visible:ring-2 aria-pressed:ring-2"
          >
            <DestinationPhoto
              slug={o.photo!}
              sizes="(min-width: 640px) 190px, 50vw"
              decorative
              className="transition-transform duration-700 group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-4">
              <span className="block text-[17px] font-bold">{o.label}</span>
              {o.hint && <span className="mt-0.5 block text-[13px] text-white/80">{o.hint}</span>}
            </span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-labelledby="question-title"
      className={`mt-8 grid gap-3 ${question.options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
    >
      {question.options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          aria-pressed={selected === o.value}
          onClick={() => onChoose(o.value)}
          className="group flex items-center justify-between gap-4 rounded-xl border border-line px-5 py-5 text-left transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
        >
          <span>
            <span className="block text-lg font-bold">{o.label}</span>
            {o.hint && <span className="mt-0.5 block text-sm text-muted group-aria-pressed:text-white/70">{o.hint}</span>}
          </span>
          <ArrowRight
            aria-hidden="true"
            className="size-5 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100 group-aria-pressed:text-white group-aria-pressed:opacity-100"
          />
        </button>
      ))}
    </div>
  );
}

/* ---------- 시작 화면 ---------- */

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="animate-fade-up grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div>
        <p className="text-sm font-semibold text-accent">여행 취향 테스트</p>
        <h1 className="mt-3 text-4xl leading-tight font-bold sm:text-5xl">
          나에게 맞는
          <br />
          국내 여행지 찾기
        </h1>
        <p className="mt-5 max-w-md text-[17px] leading-relaxed text-ink-soft">
          {QUESTIONS.length}개 질문에 답하면 동행, 계절, 풍경, 예산, 이동 수단까지 따져서 잘 맞는 여행지를 이유와 함께
          찾아 드려요.
        </p>
        <ol className="mt-8 grid max-w-md grid-cols-2 gap-x-6 gap-y-2.5 text-[15px] text-ink-soft">
          {QUESTIONS.map((q, i) => (
            <li key={q.key} className="flex gap-2.5">
              <span className="w-4 text-muted tabular-nums">{i + 1}</span>
              {q.title.replace(/[?]$/, "")}
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button type="button" onClick={onStart} className={btnPrimary}>
            테스트 시작하기
            <ArrowRight aria-hidden="true" className="size-[18px]" />
          </button>
          <p className="text-sm text-muted">약 1분 · 결과는 이 브라우저에만 저장돼요</p>
        </div>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-mist lg:aspect-[4/5]">
        <DestinationPhoto slug="jeju" sizes="(min-width: 1024px) 560px, 100vw" preload />
      </div>
    </section>
  );
}

/* ---------- 결과 화면 ---------- */

function Results({ answers, onRetake }: { answers: Answers; onRetake: () => void }) {
  const ranked = rankDestinations(answers);
  const [first, ...rest] = ranked;
  const runnersUp = rest.slice(0, 2);
  const others = rest.slice(2, 8);

  const summary = QUESTIONS.map((q) => q.options.find((o) => o.value === answers[q.key])!.label);

  return (
    <section className="animate-fade-up" aria-labelledby="result-title">
      <p className="text-sm font-semibold text-accent">취향 테스트 결과</p>
      <h1 id="result-title" className="mt-2 text-3xl font-bold sm:text-4xl">
        나와 가장 잘 맞는 여행지는 {first.destination.name}
      </h1>
      <p className="mt-3 text-[15px] text-muted">{summary.join(" · ")}</p>

      {first.score < 70 && (
        <p className="mt-6 flex gap-3 rounded-xl bg-mist px-5 py-4 text-[15px] text-ink-soft">
          <Info aria-hidden="true" className="mt-0.5 size-[18px] shrink-0" />
          고른 조건을 모두 만족하는 곳이 많지 않아요. 계절이나 이동 수단을 바꿔 다시 해 보면 더 잘 맞는 곳이 나올 수
          있어요.
        </p>
      )}

      <TopMatch result={first} />

      <h2 className="mt-20 text-2xl font-bold">이런 곳도 잘 맞아요</h2>
      <div className="mt-6 grid gap-x-6 gap-y-10 sm:grid-cols-2">
        {runnersUp.map((r) => (
          <DestinationCard
            key={r.destination.slug}
            destination={r.destination}
            match={r.score}
            sizes="(min-width: 640px) 560px, 100vw"
          />
        ))}
      </div>

      <h2 className="mt-20 text-2xl font-bold">다른 후보</h2>
      <ol className="mt-4 border-t border-line">
        {others.map((r, i) => (
          <li key={r.destination.slug} className="border-b border-line">
            <Link
              href={`/destinations/${r.destination.slug}`}
              className="flex items-center gap-4 py-3.5 transition-colors hover:bg-mist/60 focus-visible:outline-2 focus-visible:outline-ink sm:px-2"
            >
              <span className="w-5 text-center text-sm text-muted tabular-nums">{i + 4}</span>
              <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-mist">
                <DestinationPhoto slug={r.destination.slug} sizes="56px" decorative />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold">{r.destination.name}</span>
                <span className="block truncate text-sm text-muted">{r.destination.tagline}</span>
              </span>
              <MatchBar score={r.score} />
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link href="/destinations?sort=match" className={btnPrimary}>
          전체 여행지를 취향순으로 보기
        </Link>
        <button type="button" onClick={onRetake} className={btnOutline}>
          <RotateCcw aria-hidden="true" className="size-4" />
          테스트 다시 하기
        </button>
      </div>
    </section>
  );
}

function TopMatch({ result: { destination: d, score, reasons } }: { result: MatchResult }) {
  return (
    <article className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      <Link
        href={`/destinations/${d.slug}`}
        className="group relative block aspect-[4/3] overflow-hidden rounded-2xl bg-mist focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <DestinationPhoto
          slug={d.slug}
          sizes="(min-width: 1024px) 620px, 100vw"
          preload
          className="transition-transform duration-700 group-hover:scale-[1.03]"
        />
        <span className="absolute top-4 left-4 rounded-md bg-white px-2.5 py-1 text-sm font-semibold">1위</span>
      </Link>

      <div className="flex flex-col">
        <p className="text-sm text-muted">{d.region}</p>
        <h2 className="mt-1 text-4xl font-bold">{d.name}</h2>
        <p className="mt-4 flex items-baseline gap-1.5">
          <span className="text-5xl font-bold text-accent tabular-nums">{score}%</span>
          <span className="font-medium text-muted">일치</span>
        </p>
        <p className="mt-5 leading-relaxed text-ink-soft">{d.description}</p>

        <h3 className="mt-7 text-sm font-semibold">추천 이유</h3>
        <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
          {reasons.map((r) => (
            <li key={r} className="flex items-center gap-2">
              <Check aria-hidden="true" className="size-4 shrink-0 text-accent" strokeWidth={2.5} />
              {r}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          <Link href={`/destinations/${d.slug}`} className={btnPrimary}>
            1박 2일 코스 보기
            <ArrowRight aria-hidden="true" className="size-[18px]" />
          </Link>
          <SaveButton slug={d.slug} name={d.name} variant="label" />
        </div>
      </div>
    </article>
  );
}

function MatchBar({ score }: { score: number }) {
  return (
    <span className="flex w-28 items-center gap-3 sm:w-40">
      <span className="h-1 flex-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
        <span className="block h-full rounded-full bg-ink" style={{ width: `${score}%` }} />
      </span>
      <span className="w-9 text-right text-sm font-semibold tabular-nums">{score}%</span>
    </span>
  );
}
