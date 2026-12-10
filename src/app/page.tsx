import type { CSSProperties } from "react";
import Link from "next/link";
import DestinationCard from "@/components/DestinationCard";
import Postcard from "@/components/Postcard";
import { DESTINATION_BY_SLUG, DESTINATIONS, THEME_EMOJI, THEMES } from "@/data/destinations";
import { QUESTIONS } from "@/lib/quiz";
import { btnAccent, btnSecondary, eyebrow, sectionTitle } from "@/lib/ui";

const pick = (slugs: string[]) => slugs.map((s) => DESTINATION_BY_SLUG.get(s)!);

const HERO_CARDS = pick(["jeju", "gyeongju", "busan"]);
const FEATURED = pick(["busan", "gyeongju", "yeosu", "gangneung", "danyang", "jeonju"]);

const STEPS = [
  {
    emoji: "🧭",
    title: "취향 테스트",
    body: `동행, 계절, 좋아하는 풍경, 예산 등 ${QUESTIONS.length}개 질문에 답해요. 1분이면 충분해요.`,
  },
  {
    emoji: "🎯",
    title: "매칭 결과",
    body: `여행지 ${DESTINATIONS.length}곳을 100점 만점으로 점수 매겨, 잘 맞는 곳을 이유와 함께 보여 줘요.`,
  },
  {
    emoji: "🗓️",
    title: "여행 계획",
    body: "1박 2일 코스를 참고하고, 찜한 곳을 비교한 뒤 예산과 준비물까지 정리해요.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ---------- 히어로 ---------- */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-16 lg:pb-24">
          <div className="animate-rise">
            <p className={eyebrow}>취향 테스트로 찾는 국내 여행</p>
            <h1 className="mt-4 font-serif text-5xl leading-[1.15] font-black tracking-tight sm:text-6xl">
              이번 주말,
              <br />
              <span className="relative isolate inline-block">
                어디 갈래?
                <span aria-hidden="true" className="absolute inset-x-0 bottom-1 -z-10 h-4 rounded-full bg-coral/35" />
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
              검색할수록 더 헷갈리는 여행지 고르기, 이제 그만. {QUESTIONS.length}개 질문에 답하면 국내 여행지{" "}
              {DESTINATIONS.length}곳 중 <strong className="text-ink">나와 가장 잘 맞는 곳</strong>을 매칭률과 이유와
              함께 추천해 드려요.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quiz" className={`${btnAccent} text-lg`}>
                내 여행 취향 찾기 <span aria-hidden="true">→</span>
              </Link>
              <Link href="/destinations" className={btnSecondary}>
                여행지 둘러보기
              </Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
              {[
                ["여행지", `${DESTINATIONS.length}곳`],
                ["질문", `${QUESTIONS.length}개`],
                ["추천 코스", "1박 2일"],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold text-muted">{k}</dt>
                  <dd className="mt-1 font-serif text-2xl font-black">{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* 엽서 세 장을 겹쳐 놓은 그림 */}
          <div className="relative mx-auto h-[360px] w-full max-w-md sm:h-[420px]" aria-hidden="true">
            {HERO_CARDS.map((d, i) => (
              <div
                key={d.slug}
                className="animate-float absolute w-[70%] overflow-hidden rounded-3xl border-[6px] border-white shadow-2xl shadow-ink/20"
                style={
                  {
                    "--tilt": ["-8deg", "6deg", "-2deg"][i],
                    top: ["4%", "18%", "44%"][i],
                    left: ["0%", "30%", "12%"][i],
                    animationDelay: `${i * -2}s`,
                    zIndex: i,
                  } as CSSProperties
                }
              >
                <Postcard destination={d} className="aspect-[4/3]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- 이용 방법 ---------- */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className={eyebrow}>How it works</p>
          <h2 className={`${sectionTitle} mt-2`}>세 단계면 여행 준비 끝</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative rounded-3xl bg-paper p-6">
                <span className="font-serif text-5xl font-black text-coral/40">{String(i + 1).padStart(2, "0")}</span>
                <p className="mt-3 flex items-center gap-2 text-lg font-black">
                  <span aria-hidden="true">{s.emoji}</span>
                  {s.title}
                </p>
                <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- 테마로 찾기 ---------- */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className={eyebrow}>Browse by theme</p>
        <h2 className={`${sectionTitle} mt-2`}>끌리는 테마부터 골라 보세요</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {THEMES.map((t) => {
            const count = DESTINATIONS.filter((d) => d.themes.includes(t)).length;
            return (
              <li key={t}>
                <Link
                  href={`/destinations?theme=${encodeURIComponent(t)}`}
                  className="group flex items-center justify-between rounded-2xl border border-line bg-surface px-4 py-4 transition hover:-translate-y-0.5 hover:border-ink/30 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-coral"
                >
                  <span className="flex items-center gap-2 font-bold">
                    <span aria-hidden="true" className="text-2xl transition group-hover:scale-110">
                      {THEME_EMOJI[t]}
                    </span>
                    {t}
                  </span>
                  <span className="text-sm font-semibold text-muted">{count}곳</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- 추천 여행지 ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className={eyebrow}>Popular picks</p>
            <h2 className={`${sectionTitle} mt-2`}>1박 2일로 떠나기 좋은 곳</h2>
          </div>
          <Link href="/destinations" className="font-bold text-coral-ink underline-offset-4 hover:underline">
            전체 {DESTINATIONS.length}곳 보기 →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>

      {/* ---------- 마지막 안내 ---------- */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white sm:px-12">
          <div aria-hidden="true" className="absolute -top-16 -right-10 size-64 rounded-full bg-coral/30 blur-3xl" />
          <div aria-hidden="true" className="absolute -bottom-20 left-10 size-64 rounded-full bg-teal/30 blur-3xl" />
          <div className="relative max-w-xl">
            <h2 className="font-serif text-3xl font-black sm:text-4xl">아직 못 정했다면?</h2>
            <p className="mt-3 text-lg text-white/80">
              친구랑 의견이 안 맞을 때도 좋아요. 각자 테스트해 보고 결과를 비교해 보세요.
            </p>
            <Link href="/quiz" className={`${btnAccent} mt-8`}>
              {QUESTIONS.length}개 질문으로 찾기 <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
