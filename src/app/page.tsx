import { ArrowRight } from "lucide-react";
import Link from "next/link";
import DestinationCard from "@/components/DestinationCard";
import DestinationPhoto, { PhotoCredit } from "@/components/DestinationPhoto";
import { DESTINATION_BY_SLUG, DESTINATIONS, REGIONS, THEMES, type Theme } from "@/data/destinations";
import { josa } from "@/lib/josa";
import { QUESTIONS, rankDestinations, type Answers } from "@/lib/quiz";
import { btnLight, btnPrimary, container, kicker, sectionTitle } from "@/lib/ui";

const HERO = "gyeongju";

/** 테마마다 대표 사진으로 쓸 여행지 */
const THEME_PHOTO: Record<Theme, string> = {
  바다: "geoje",
  자연: "sokcho",
  역사: "andong",
  맛집: "jeonju",
  감성: "namhae",
  야경: "yeosu",
  액티비티: "mokpo",
  힐링: "damyang",
};

const FEATURED = ["busan", "jeju", "gangneung", "suncheon", "danyang", "gongju-buyeo"].map(
  (s) => DESTINATION_BY_SLUG.get(s)!,
);

/** 홈 화면의 "결과 미리보기"에 쓰는 예시 답변 (PRD 시나리오 1과 같은 답) */
const SAMPLE: Answers = {
  companion: "친구",
  season: "여름",
  scenery: "바다",
  style: "알참",
  priority: "맛집",
  budget: 2,
  transport: "대중교통",
};

const STEPS = [
  { title: "취향 테스트", body: `동행, 계절, 좋아하는 풍경, 예산 등 ${QUESTIONS.length}개 질문에 답해요.` },
  { title: "이유가 있는 추천", body: `여행지 ${DESTINATIONS.length}곳을 100점 만점으로 계산해 잘 맞는 순서와 이유를 보여 줘요.` },
  { title: "비교하고 계획하기", body: "찜한 곳을 나란히 비교하고, 예산과 준비물까지 한 번에 정리해요." },
];

export default function HomePage() {
  const sample = rankDestinations(SAMPLE).slice(0, 3);

  return (
    <>
      {/* ---------- 첫 화면 ---------- */}
      <section className="relative -mt-16 h-[88vh] min-h-[560px] max-h-[880px] overflow-hidden bg-ink text-white">
        <DestinationPhoto slug={HERO} sizes="100vw" preload />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/10 to-black/65" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/15 to-transparent" />
        <div className={`${container} relative flex h-full flex-col justify-end pb-20 sm:pb-24`}>
          <p className="text-[15px] font-medium text-white/85">취향 테스트로 찾는 국내 여행</p>
          <h1 className="mt-3 text-5xl leading-[1.1] font-bold sm:text-7xl">
            이번 주말,
            <br />
            어디 갈래?
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/90">
            {QUESTIONS.length}개 질문에 답하면 전국 {DESTINATIONS.length}곳 중 나와 가장 잘 맞는 여행지를 이유와 함께
            추천해 드려요.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/quiz" className={btnLight}>
              취향 테스트 시작하기
              <ArrowRight aria-hidden="true" className="size-[18px]" />
            </Link>
            <Link
              href="/destinations"
              className="inline-flex h-12 items-center rounded-lg border border-white/60 px-6 font-semibold transition-colors hover:bg-white/10"
            >
              여행지 둘러보기
            </Link>
          </div>
        </div>
        <p className="absolute right-4 bottom-3 text-white/70">
          <span className="text-[11px]">{DESTINATION_BY_SLUG.get(HERO)!.name} · </span>
          <PhotoCredit slug={HERO} />
        </p>
      </section>

      {/* ---------- 테마별 ---------- */}
      <section className={`${container} pt-20 sm:pt-24`}>
        <SectionHeader title="테마별 여행지" href="/destinations" linkLabel="전체 보기" />
        <ul className="no-scrollbar -mx-5 mt-8 flex snap-x gap-3 overflow-x-auto px-5 sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0">
          {THEMES.map((t) => {
            const count = DESTINATIONS.filter((d) => d.themes.includes(t)).length;
            return (
              <li key={t} className="w-[42vw] shrink-0 snap-start sm:w-auto">
                <Link
                  href={`/destinations?theme=${encodeURIComponent(t)}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-xl bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:aspect-[4/3]"
                >
                  <DestinationPhoto
                    slug={THEME_PHOTO[t]}
                    sizes="(min-width: 640px) 280px, 42vw"
                    decorative
                    className="transition-transform duration-700 group-hover:scale-105"
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4 text-white">
                    <span className="text-lg font-bold">{t}</span>
                    <span className="text-sm text-white/80">{count}곳</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ---------- 취향 테스트 소개 ---------- */}
      <section className="mt-24 bg-mist py-20 sm:mt-28 sm:py-24">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
          <div>
            <p className={kicker}>여행 취향 테스트</p>
            <h2 className="mt-3 text-3xl leading-snug font-bold sm:text-4xl">
              고민은 1분이면 충분해요
            </h2>
            <p className="mt-4 max-w-md text-[17px] leading-relaxed text-ink-soft">
              검색할수록 더 헷갈리는 여행지 고르기. 질문에 답하면 점수와 이유로 비교해 드려요.
            </p>
            <ol className="mt-10 space-y-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-5">
                  <span className="text-sm font-semibold text-muted tabular-nums">0{i + 1}</span>
                  <div>
                    <p className="font-bold">{s.title}</p>
                    <p className="mt-1 text-ink-soft">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Link href="/quiz" className={`${btnPrimary} mt-10`}>
              테스트 시작하기
              <ArrowRight aria-hidden="true" className="size-[18px]" />
            </Link>
          </div>

          {/* 실제 점수 계산 결과를 그대로 보여 주는 미리보기 */}
          <figure className="rounded-2xl bg-canvas p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_40px_-12px_rgba(0,0,0,0.15)] sm:p-8">
            <figcaption className="text-sm text-muted">
              예시 결과 · 친구와 · 여름 · 바다 · 맛집 · 대중교통
            </figcaption>
            <ol className="mt-5 space-y-4">
              {sample.map((r, i) => (
                <li key={r.destination.slug} className="flex items-center gap-4">
                  <span className="w-4 text-sm text-muted tabular-nums">{i + 1}</span>
                  <span className="relative size-14 shrink-0 overflow-hidden rounded-lg bg-mist">
                    <DestinationPhoto slug={r.destination.slug} sizes="56px" decorative />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{r.destination.name}</span>
                    <span className="mt-1.5 block h-1 overflow-hidden rounded-full bg-line" aria-hidden="true">
                      <span className="block h-full rounded-full bg-ink" style={{ width: `${r.score}%` }} />
                    </span>
                  </span>
                  <span className={`w-12 text-right font-bold tabular-nums ${i === 0 ? "text-accent" : ""}`}>
                    {r.score}%
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-ink-soft">
              <span className="font-semibold text-ink">{josa(sample[0].destination.name, "을/를")} 추천한 이유</span>
              <br />
              {sample[0].reasons.join(" · ")}
            </p>
          </figure>
        </div>
      </section>

      {/* ---------- 추천 여행지 ---------- */}
      <section className={`${container} pt-24 sm:pt-28`}>
        <SectionHeader title="지금 떠나기 좋은 곳" href="/destinations" linkLabel="전체 보기" />
        <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED.map((d) => (
            <DestinationCard key={d.slug} destination={d} />
          ))}
        </div>
      </section>

      {/* ---------- 권역별 ---------- */}
      <section className={`${container} pt-24 sm:pt-28`}>
        <h2 className={sectionTitle}>권역별로 둘러보기</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 sm:grid-cols-3 lg:grid-cols-6">
          {REGIONS.map((region) => (
            <div key={region}>
              <h3 className="text-sm font-semibold text-muted">{region}</h3>
              <ul className="mt-3 space-y-2">
                {DESTINATIONS.filter((d) => d.region === region).map((d) => (
                  <li key={d.slug}>
                    <Link href={`/destinations/${d.slug}`} className="-my-1 inline-block py-1 pr-3 font-medium hover:text-accent">
                      {d.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- 마지막 안내 ---------- */}
      <section className={`${container} pt-24 sm:pt-28`}>
        <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-16 text-white sm:px-14 sm:py-20">
          <DestinationPhoto slug="suncheon" sizes="(min-width: 1200px) 1136px, 100vw" decorative />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-black/10" />
          <div className="relative max-w-md">
            <h2 className="text-3xl leading-snug font-bold sm:text-4xl">아직 어디로 갈지 못 정했나요?</h2>
            <p className="mt-4 text-white/85">친구와 의견이 다를 때도 좋아요. 각자 테스트해 보고 결과를 비교해 보세요.</p>
            <Link href="/quiz" className={`${btnLight} mt-8`}>
              {QUESTIONS.length}개 질문으로 찾기
              <ArrowRight aria-hidden="true" className="size-[18px]" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeader({ title, href, linkLabel }: { title: string; href: string; linkLabel: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className={sectionTitle}>{title}</h2>
      <Link
        href={href}
        className="-my-2 inline-flex shrink-0 items-center gap-1 py-2 text-[15px] font-medium text-muted hover:text-ink"
      >
        {linkLabel}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}
