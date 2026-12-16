import { Lightbulb, TrainFront } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DestinationCard from "@/components/DestinationCard";
import DestinationPhoto, { PhotoCredit } from "@/components/DestinationPhoto";
import ItineraryTabs from "@/components/ItineraryTabs";
import MatchBadge from "@/components/MatchBadge";
import PlanButton from "@/components/PlanButton";
import SaveButton from "@/components/SaveButton";
import {
  BUDGET_LABELS,
  DESTINATION_BY_SLUG,
  DESTINATIONS,
  TRANSIT_LABELS,
  similarDestinations,
} from "@/data/destinations";
import { josa } from "@/lib/josa";
import { container, sectionTitle } from "@/lib/ui";

/** 여행지 20곳의 상세 페이지를 빌드할 때 모두 미리 만들어 둡니다. */
export function generateStaticParams() {
  return DESTINATIONS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps<"/destinations/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const d = DESTINATION_BY_SLUG.get(slug);
  if (!d) return {};
  return {
    title: `${d.name} 여행`,
    description: `${d.tagline} — ${d.description}`,
  };
}

export default async function DestinationPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  const d = DESTINATION_BY_SLUG.get(slug);
  if (!d) notFound();

  const info: [string, string][] = [
    ["권역", d.region],
    ["추천 계절", d.seasons.join(" · ")],
    ["예산 수준", BUDGET_LABELS[d.budget]],
    ["대중교통", TRANSIT_LABELS[d.transit]],
    ["여행 속도", d.pace === "여유" ? "여유롭게 쉬어 가기" : "알차게 둘러보기"],
    ["어울리는 동행", d.companions.join(" · ")],
  ];

  return (
    <>
      {/* ---------- 대표 사진 ---------- */}
      <section className="relative h-[58vh] min-h-[380px] max-h-[640px] overflow-hidden bg-ink">
        <DestinationPhoto slug={d.slug} sizes="100vw" preload />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />
        <div className={`${container} relative flex h-full flex-col justify-end pb-10 text-white sm:pb-14`}>
          <nav aria-label="현재 위치" className="text-sm text-white/80">
            <Link href="/destinations" className="-my-1.5 inline-block py-1.5 hover:text-white hover:underline">
              여행지
            </Link>
            <span aria-hidden="true" className="mx-1.5">
              /
            </span>
            <span aria-current="page">{d.region}</span>
          </nav>
          <h1 className="mt-3 text-5xl font-bold sm:text-6xl">{d.name}</h1>
          <p className="mt-3 text-lg text-white/90 sm:text-xl">{d.tagline}</p>
        </div>
        <PhotoCredit slug={d.slug} className="absolute right-4 bottom-3 text-white/70" />
      </section>

      <div className={container}>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-line py-5">
          <SaveButton slug={d.slug} name={d.name} variant="label" />
          <PlanButton slug={d.slug} />
          <div className="sm:ml-auto">
            <MatchBadge slug={d.slug} />
          </div>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16">
          <div className="min-w-0 space-y-16">
            <section aria-labelledby="about">
              <h2 id="about" className={sectionTitle}>
                {josa(d.name, "은/는")} 이런 곳이에요
              </h2>
              <p className="mt-5 text-[17px] leading-[1.8] text-ink-soft">{d.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="테마">
                {d.themes.map((t) => (
                  <li key={t}>
                    <Link
                      href={`/destinations?theme=${encodeURIComponent(t)}`}
                      className="inline-flex h-8 items-center rounded-full border border-line px-3.5 text-sm text-ink-soft transition-colors hover:border-ink hover:text-ink"
                    >
                      {t}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="highlights">
              <h2 id="highlights" className={sectionTitle}>
                꼭 가 볼 곳
              </h2>
              <ol className="mt-6 grid gap-x-10 sm:grid-cols-2">
                {d.highlights.map((h, i) => (
                  <li key={h.name} className="flex gap-4 border-t border-line py-5">
                    <span className="w-6 shrink-0 text-sm font-semibold text-muted tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="text-[17px] font-bold">{h.name}</p>
                      <p className="mt-1 leading-relaxed text-ink-soft">{h.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="course">
              <h2 id="course" className={sectionTitle}>
                추천 1박 2일 코스
              </h2>
              <ItineraryTabs days={d.itinerary} />
            </section>

            <section aria-labelledby="foods">
              <h2 id="foods" className={sectionTitle}>
                꼭 먹어 볼 음식
              </h2>
              <ul className="mt-6 grid grid-cols-3 gap-3">
                {d.foods.map((f) => (
                  <li key={f} className="rounded-xl bg-mist px-3 py-6 text-center font-semibold sm:text-[17px]">
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-xl border border-line p-6">
              <h2 className="text-lg font-bold">여행 정보</h2>
              <dl className="mt-3 divide-y divide-line">
                {info.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 py-3 text-[15px]">
                    <dt className="shrink-0 text-muted">{k}</dt>
                    <dd className="text-right font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 space-y-4 border-t border-line pt-5 text-[15px]">
                <div className="flex gap-3">
                  <TrainFront aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-muted" />
                  <div>
                    <p className="font-semibold">가는 방법</p>
                    <p className="mt-1 leading-relaxed text-ink-soft">{d.access}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Lightbulb aria-hidden="true" className="mt-0.5 size-[18px] shrink-0 text-accent" />
                  <div>
                    <p className="font-semibold">여행 팁</p>
                    <p className="mt-1 leading-relaxed text-ink-soft">{d.tip}</p>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section aria-labelledby="similar" className="mt-24 border-t border-line pt-14">
          <h2 id="similar" className={sectionTitle}>
            분위기가 비슷한 여행지
          </h2>
          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {similarDestinations(d).map((s) => (
              <DestinationCard key={s.slug} destination={s} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
