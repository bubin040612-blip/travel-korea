"use client";

import Link from "next/link";
import { useState } from "react";
import Postcard from "@/components/Postcard";
import SaveButton from "@/components/SaveButton";
import { QUESTIONS, rankDestinations, type Answers, type MatchResult } from "@/lib/quiz";
import { useHydrated, useQuizAnswers } from "@/lib/storage";
import { btnAccent, btnPrimary, btnSecondary, eyebrow, tag } from "@/lib/ui";

type Draft = Partial<Answers>;

/** 취향 테스트 전체 흐름: 시작 화면 → 질문 7개 → 결과 */
export default function QuizFlow() {
  const hydrated = useHydrated();
  const { answers: saved, save, clear } = useQuizAnswers();
  const [step, setStep] = useState<number | null>(null); // null = 시작 화면
  const [draft, setDraft] = useState<Draft>({});

  // 테스트를 진행 중이 아니고 저장된 답변이 있으면 결과를 보여 줍니다.
  if (step === null && hydrated && saved) {
    return (
      <Results
        answers={saved}
        onRetake={() => {
          clear();
          setDraft({});
          setStep(0);
        }}
      />
    );
  }

  if (step === null) {
    return <Intro onStart={() => setStep(0)} />;
  }

  const question = QUESTIONS[step];
  const total = QUESTIONS.length;

  function choose(value: Answers[keyof Answers]) {
    const next = { ...draft, [question.key]: value };
    setDraft(next);
    if (step! + 1 < total) {
      setStep(step! + 1);
    } else {
      save(next as Answers); // 마지막 질문 → 저장하면 결과 화면으로
      setStep(null);
      window.scrollTo({ top: 0 });
    }
  }

  return (
    <section aria-labelledby="question-title" className="mx-auto max-w-2xl">
      <div className="flex items-center justify-between text-sm font-bold">
        <button
          type="button"
          onClick={() => (step === 0 ? setStep(null) : setStep(step - 1))}
          className="rounded-full px-2 py-1 text-muted hover:text-ink focus-visible:outline-2 focus-visible:outline-coral"
        >
          ← 이전
        </button>
        <span className="text-muted">
          <span className="text-ink">{step + 1}</span> / {total}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="테스트 진행률"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={step + 1}
        className="mt-3 h-2 overflow-hidden rounded-full bg-sand"
      >
        <div
          className="h-full rounded-full bg-coral transition-all duration-500"
          style={{ width: `${((step + 1) / total) * 100}%` }}
        />
      </div>

      <div key={step} className="animate-rise">
        <h1 id="question-title" className="mt-10 font-serif text-3xl font-black tracking-tight sm:text-4xl">
          {question.title}
        </h1>
        <div
          role="group"
          aria-labelledby="question-title"
          className={`mt-8 grid gap-3 ${question.options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
        >
          {question.options.map((o) => {
            const selected = draft[question.key] === o.value;
            return (
              <button
                key={String(o.value)}
                type="button"
                aria-pressed={selected}
                onClick={() => choose(o.value)}
                className="group flex items-center gap-4 rounded-3xl border-2 border-line bg-surface p-5 text-left transition hover:-translate-y-0.5 hover:border-ink/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-coral aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
              >
                <span
                  aria-hidden="true"
                  className="grid size-14 shrink-0 place-items-center rounded-2xl bg-paper text-3xl transition group-hover:scale-110 group-aria-pressed:bg-white/15"
                >
                  {o.emoji}
                </span>
                <span>
                  <span className="block text-lg font-black">{o.label}</span>
                  {o.hint && (
                    <span className="mt-0.5 block text-sm text-muted group-aria-pressed:text-white/70">{o.hint}</span>
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- 시작 화면 ---------- */

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <section className="animate-rise mx-auto max-w-2xl text-center">
      <span aria-hidden="true" className="text-6xl">
        🧭
      </span>
      <p className={`${eyebrow} mt-6`}>Travel taste test</p>
      <h1 className="mt-3 font-serif text-4xl font-black tracking-tight sm:text-5xl">나에게 맞는 여행지 찾기</h1>
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
        {QUESTIONS.length}개 질문에 답하면 동행, 계절, 풍경, 예산, 이동 수단까지 따져서 잘 맞는 여행지를 찾아 드려요.
      </p>
      <ul className="mx-auto mt-8 flex max-w-md flex-wrap justify-center gap-2">
        {QUESTIONS.map((q) => (
          <li key={q.key} className={tag}>
            {q.title.replace(/[?]$/, "")}
          </li>
        ))}
      </ul>
      <button type="button" onClick={onStart} className={`${btnAccent} mt-10 text-lg`}>
        테스트 시작하기 <span aria-hidden="true">→</span>
      </button>
      <p className="mt-4 text-sm text-muted">약 1분 · 결과는 이 브라우저에 저장돼요</p>
    </section>
  );
}

/* ---------- 결과 화면 ---------- */

function Results({ answers, onRetake }: { answers: Answers; onRetake: () => void }) {
  const ranked = rankDestinations(answers);
  const [first, ...rest] = ranked;
  const podium = rest.slice(0, 2);
  const others = rest.slice(2, 8);

  const summary = QUESTIONS.map((q) => q.options.find((o) => o.value === answers[q.key])!).map(
    (o) => `${o.emoji} ${o.label}`,
  );

  return (
    <section className="animate-rise" aria-labelledby="result-title">
      <p className={eyebrow}>Your match</p>
      <h1 id="result-title" className="mt-2 font-serif text-3xl font-black tracking-tight sm:text-4xl">
        당신에게 딱 맞는 여행지는 <span className="text-coral-ink">{first.destination.name}</span>!
      </h1>
      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="내 답변">
        {summary.map((s) => (
          <li key={s} className={tag}>
            {s}
          </li>
        ))}
      </ul>

      {first.score < 70 && (
        <p className="mt-6 rounded-2xl bg-coral-soft px-5 py-4 text-sm font-semibold text-coral-ink">
          💡 고른 조건을 모두 만족하는 곳이 많지 않아요. 계절이나 이동 수단을 바꿔 다시 해 보면 더 잘 맞는 곳이 나올
          수 있어요.
        </p>
      )}

      <TopMatch result={first} />

      <h2 className="mt-12 text-lg font-black">이런 곳도 잘 맞아요</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {podium.map((r, i) => (
          <RunnerUp key={r.destination.slug} result={r} rank={i + 2} />
        ))}
      </div>

      <h2 className="mt-12 text-lg font-black">다른 후보 순위</h2>
      <ol className="mt-4 divide-y divide-line overflow-hidden rounded-3xl border border-line bg-surface">
        {others.map((r, i) => (
          <li key={r.destination.slug}>
            <Link
              href={`/destinations/${r.destination.slug}`}
              className="flex items-center gap-4 px-5 py-3.5 transition hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-coral"
            >
              <span className="w-6 text-center font-serif font-black text-muted">{i + 4}</span>
              <Postcard destination={r.destination} size="thumb" className="size-10 shrink-0 rounded-xl" />
              <span className="flex-1 font-bold">{r.destination.name}</span>
              <MatchBar score={r.score} />
            </Link>
          </li>
        ))}
      </ol>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/destinations?sort=match" className={btnPrimary}>
          전체 여행지를 취향순으로 보기
        </Link>
        <button type="button" onClick={onRetake} className={btnSecondary}>
          <span aria-hidden="true">↺</span> 테스트 다시 하기
        </button>
      </div>
    </section>
  );
}

function TopMatch({ result: { destination: d, score, reasons } }: { result: MatchResult }) {
  return (
    <article className="mt-8 grid overflow-hidden rounded-[2rem] border border-line bg-surface shadow-xl shadow-ink/10 md:grid-cols-[1.1fr_1fr]">
      <div className="relative">
        <Postcard destination={d} className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-80" />
        <span className="absolute top-4 right-4 rounded-full bg-gold px-3 py-1 text-sm font-black text-ink shadow-lg">
          🏆 1위
        </span>
      </div>
      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex items-end gap-2">
          <span className="font-serif text-6xl font-black text-coral-ink">{score}</span>
          <span className="pb-2 text-lg font-black text-muted">% 일치</span>
        </div>
        <p className="mt-3 text-lg font-bold">{d.tagline}</p>
        <p className="mt-2 leading-relaxed text-ink-soft">{d.description}</p>
        <p className="mt-5 text-sm font-black text-muted">추천 이유</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {reasons.map((r) => (
            <li key={r} className="rounded-full bg-teal-soft px-3 py-1 text-sm font-bold text-teal-ink">
              ✓ {r}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-6">
          <Link href={`/destinations/${d.slug}`} className={btnPrimary}>
            1박 2일 코스 보기 <span aria-hidden="true">→</span>
          </Link>
          <SaveButton slug={d.slug} name={d.name} variant="label" />
        </div>
      </div>
    </article>
  );
}

function RunnerUp({ result: { destination: d, score, reasons }, rank }: { result: MatchResult; rank: number }) {
  return (
    <article className="relative flex gap-4 rounded-3xl border border-line bg-surface p-4">
      <Link href={`/destinations/${d.slug}`} className="shrink-0 focus-visible:outline-2 focus-visible:outline-coral">
        <Postcard destination={d} showName={false} className="size-28 rounded-2xl" />
        <span className="sr-only">{d.name} 자세히 보기</span>
      </Link>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-black text-muted">{rank}위</p>
        <Link href={`/destinations/${d.slug}`} className="font-serif text-2xl font-black hover:underline">
          {d.name}
        </Link>
        <p className="mt-1 text-sm font-black text-coral-ink">{score}% 일치</p>
        <p className="mt-2 line-clamp-2 text-sm text-muted">{reasons.join(" · ")}</p>
      </div>
      <div className="absolute top-3 right-3">
        <SaveButton slug={d.slug} name={d.name} />
      </div>
    </article>
  );
}

function MatchBar({ score }: { score: number }) {
  return (
    <span className="flex w-32 items-center gap-2">
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-sand" aria-hidden="true">
        <span className="block h-full rounded-full bg-teal" style={{ width: `${score}%` }} />
      </span>
      <span className="w-10 text-right text-sm font-black">{score}%</span>
    </span>
  );
}
