import Link from "next/link";
import Postcard from "@/components/Postcard";
import SaveButton from "@/components/SaveButton";
import { BUDGET_LABELS, THEME_EMOJI, TRANSIT_LABELS, type Destination } from "@/data/destinations";
import { tag } from "@/lib/ui";

type Props = {
  destination: Destination;
  match?: number; // 취향 매칭률 (테스트를 했을 때만)
};

export default function DestinationCard({ destination: d, match }: Props) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface transition hover:-translate-y-1 hover:shadow-xl hover:shadow-ink/10">
      <Link
        href={`/destinations/${d.slug}`}
        className="flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-coral"
      >
        <Postcard destination={d} className="aspect-[4/3] w-full" />
        <div className="flex flex-1 flex-col gap-3 p-5">
          <p className="font-semibold text-ink-soft">{d.tagline}</p>
          <ul className="flex flex-wrap gap-1.5" aria-label="테마">
            {d.themes.slice(0, 3).map((t) => (
              <li key={t} className={tag}>
                <span aria-hidden="true">{THEME_EMOJI[t]}</span>
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-auto flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold text-muted">
            <span>💰 예산 {BUDGET_LABELS[d.budget]}</span>
            <span>🚆 {TRANSIT_LABELS[d.transit]}</span>
          </p>
        </div>
      </Link>

      {match !== undefined && (
        <span className="absolute top-4 left-1/2 -translate-x-1/2 rounded-full bg-ink px-3 py-1 text-xs font-black text-white shadow-lg">
          취향 {match}% 일치
        </span>
      )}
      <div className="absolute top-3 right-3">
        <SaveButton slug={d.slug} name={d.name} />
      </div>
    </article>
  );
}
