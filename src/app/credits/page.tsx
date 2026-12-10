import type { Metadata } from "next";
import Link from "next/link";
import DestinationPhoto from "@/components/DestinationPhoto";
import { DESTINATIONS } from "@/data/destinations";
import { PHOTOS } from "@/data/photos";
import { container } from "@/lib/ui";

export const metadata: Metadata = {
  title: "사진 출처",
  description: "트레블코리아에 쓰인 여행지 사진의 저작자와 라이선스입니다.",
};

/** 자유 라이선스 사진은 저작자와 라이선스를 밝혀야 하므로, 모든 사진의 출처를 한곳에 모았습니다. */
export default function CreditsPage() {
  return (
    <div className={`${container} pt-12 sm:pt-16`}>
      <h1 className="text-3xl font-bold sm:text-4xl">사진 출처</h1>
      <p className="mt-3 max-w-2xl text-[17px] leading-relaxed text-ink-soft">
        트레블코리아의 여행지 사진은 모두{" "}
        <a href="https://commons.wikimedia.org" className="underline underline-offset-2 hover:text-ink">
          위키미디어 공용
        </a>
        에 올라온 자유 라이선스 사진이에요. 라이선스 조건에 따라 저작자와 라이선스를 밝히며, 웹에 맞게 크기만
        줄여서 사용했어요.
      </p>

      <ul className="mt-10 grid gap-x-8 border-t border-line sm:grid-cols-2">
        {DESTINATIONS.map((d) => {
          const p = PHOTOS[d.slug];
          return (
            <li key={d.slug} className="flex items-center gap-4 border-b border-line py-4">
              <Link
                href={`/destinations/${d.slug}`}
                className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-mist"
                aria-label={`${d.name} 상세 페이지`}
              >
                <DestinationPhoto slug={d.slug} sizes="64px" decorative />
              </Link>
              <div className="min-w-0 text-[15px]">
                <p className="font-semibold">
                  {d.name} <span className="font-normal text-muted">· {p.subject}</span>
                </p>
                <p className="mt-0.5 text-ink-soft">
                  <a href={p.source} className="underline-offset-2 hover:underline">
                    {p.author}
                  </a>
                  {" · "}
                  <a href={p.licenseUrl} className="underline-offset-2 hover:underline">
                    {p.license}
                  </a>
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
