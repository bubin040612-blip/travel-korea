import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import DestinationCard from "@/components/DestinationCard";
import ItineraryTabs from "@/components/ItineraryTabs";
import MatchBadge from "@/components/MatchBadge";
import PlanButton from "@/components/PlanButton";
import Postcard from "@/components/Postcard";
import SaveButton from "@/components/SaveButton";
import {
  BUDGET_LABELS,
  DESTINATION_BY_SLUG,
  DESTINATIONS,
  THEME_EMOJI,
  TRANSIT_LABELS,
  similarDestinations,
} from "@/data/destinations";
import { card, eyebrow, sectionTitle, tag } from "@/lib/ui";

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
    <div className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
      <nav aria-label="현재 위치" className="text-sm font-semibold text-muted">
        <Link href="/destinations" className="hover:text-ink hover:underline">
          여행지
        </Link>
        <span aria-hidden="true"> › </span>
        <span className="text-ink" aria-current="page">
          {d.name}
        </span>
      </nav>

      <h1 className="sr-only">
        {d.name} — {d.tagline}
      </h1>
      <Postcard destination={d} size="hero" className="mt-4 h-72 rounded-[2rem] sm:h-96" />

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <SaveButton slug={d.slug} name={d.name} variant="label" />
        <PlanButton slug={d.slug} />
        <MatchBadge slug={d.slug} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="min-w-0 space-y-12">
          <section>
            <p className={eyebrow}>About</p>
            <h2 className={`${sectionTitle} mt-2`}>{d.tagline}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{d.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="테마">
              {d.themes.map((t) => (
                <li key={t}>
                  <Link
                    href={`/destinations?theme=${encodeURIComponent(t)}`}
                    className={`${tag} px-3 py-1.5 text-sm hover:bg-ink hover:text-white`}
                  >
                    <span aria-hidden="true">{THEME_EMOJI[t]}</span>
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
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {d.highlights.map((h, i) => (
                <li key={h.name} className={`${card} p-5`}>
                  <span className="font-serif text-sm font-black text-coral-ink">0{i + 1}</span>
                  <p className="mt-1 text-lg font-black">{h.name}</p>
                  <p className="mt-1.5 leading-relaxed text-ink-soft">{h.desc}</p>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="course">
            <h2 id="course" className={sectionTitle}>
              추천 1박 2일 코스
            </h2>
            <ItineraryTabs days={d.itinerary} />
          </section>

          <section aria-labelledby="foods">
            <h2 id="foods" className={sectionTitle}>
              대표 먹거리
            </h2>
            <ul className="mt-6 grid grid-cols-3 gap-3">
              {d.foods.map((f) => (
                <li key={f} className={`${card} px-3 py-5 text-center font-black sm:text-lg`}>
                  <span aria-hidden="true" className="mb-1 block text-2xl">
                    🍽️
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className={`${card} p-6`}>
            <h2 className="text-lg font-black">여행 정보</h2>
            <dl className="mt-4 divide-y divide-line">
              {info.map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 py-2.5 text-sm">
                  <dt className="shrink-0 font-semibold text-muted">{k}</dt>
                  <dd className="text-right font-bold">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-4 rounded-2xl bg-paper p-4 text-sm">
              <p className="font-black">🚆 가는 방법</p>
              <p className="mt-1 leading-relaxed text-ink-soft">{d.access}</p>
            </div>
            <div className="mt-3 rounded-2xl bg-coral-soft p-4 text-sm">
              <p className="font-black text-coral-ink">💡 여행 팁</p>
              <p className="mt-1 leading-relaxed text-ink-soft">{d.tip}</p>
            </div>
          </div>
        </aside>
      </div>

      <section aria-labelledby="similar" className="mt-16">
        <p className={eyebrow}>Similar places</p>
        <h2 id="similar" className={`${sectionTitle} mt-2`}>
          분위기가 비슷한 여행지
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {similarDestinations(d).map((s) => (
            <DestinationCard key={s.slug} destination={s} />
          ))}
        </div>
      </section>
    </div>
  );
}
