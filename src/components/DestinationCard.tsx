import Link from "next/link";
import DestinationPhoto from "@/components/DestinationPhoto";
import SaveButton from "@/components/SaveButton";
import { BUDGET_LABELS, TRANSIT_LABELS, type Destination } from "@/data/destinations";

type Props = {
  destination: Destination;
  match?: number; // 취향 매칭률 (테스트를 했을 때만)
  /** 카드가 놓이는 칸의 대략적인 폭 (사진 크기를 고르는 데 사용) */
  sizes?: string;
};

export default function DestinationCard({
  destination: d,
  match,
  sizes = "(min-width: 1024px) 370px, (min-width: 640px) 50vw, 100vw",
}: Props) {
  return (
    <article className="group relative">
      <Link href={`/destinations/${d.slug}`} className="block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-mist">
          <DestinationPhoto
            slug={d.slug}
            sizes={sizes}
            decorative
            className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
        </div>
        <div className="mt-3.5">
          <p className="text-[13px] text-muted">
            {d.region} · {d.themes.slice(0, 3).join(" · ")}
          </p>
          <h3 className="mt-1 text-lg font-bold">{d.name}</h3>
          <p className="mt-0.5 line-clamp-1 text-[15px] text-ink-soft">{d.tagline}</p>
          <p className="mt-2 text-[13px] text-muted">
            예산 {BUDGET_LABELS[d.budget]} · {TRANSIT_LABELS[d.transit]}
          </p>
        </div>
      </Link>

      {match !== undefined && (
        <span className="pointer-events-none absolute top-3 left-3 rounded-md bg-white/95 px-2 py-1 text-xs font-semibold shadow-sm">
          취향 {match}% 일치
        </span>
      )}
      <div className="absolute top-2.5 right-2.5">
        <SaveButton slug={d.slug} name={d.name} />
      </div>
    </article>
  );
}
