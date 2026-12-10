import Image from "next/image";
import { DESTINATION_BY_SLUG } from "@/data/destinations";
import { PHOTOS } from "@/data/photos";

type Props = {
  slug: string;
  /** 화면 폭에 따라 실제로 보이는 크기 (브라우저가 알맞은 크기의 사진을 고르게 함) */
  sizes: string;
  className?: string;
  /** 첫 화면의 큰 사진처럼 바로 보여야 하는 사진이면 true */
  preload?: boolean;
  /** 장식용으로만 쓰여 화면 낭독기가 읽지 않아도 되는 경우 true */
  decorative?: boolean;
};

/**
 * 여행지 사진. 부모 요소의 크기를 꽉 채우므로, 부모에 relative 와 높이(또는 aspect-*)를 주세요.
 * 사진 파일을 import 해 두었기 때문에 흐릿한 미리보기(blur)가 먼저 보이고 원본이 불러와집니다.
 */
export default function DestinationPhoto({ slug, sizes, className = "", preload = false, decorative = false }: Props) {
  const photo = PHOTOS[slug];
  const name = DESTINATION_BY_SLUG.get(slug)?.name ?? "";
  return (
    <Image
      src={photo.src}
      alt={decorative ? "" : `${name} ${photo.subject}`}
      fill
      sizes={sizes}
      placeholder="blur"
      preload={preload}
      className={`object-cover ${className}`}
    />
  );
}

/** 사진 저작자와 라이선스 표기 (자유 라이선스 사진을 쓸 때 꼭 필요) */
export function PhotoCredit({ slug, className = "" }: { slug: string; className?: string }) {
  const photo = PHOTOS[slug];
  return (
    <a
      href={photo.source}
      target="_blank"
      rel="noopener noreferrer"
      className={`text-[11px] leading-none hover:underline ${className}`}
    >
      사진: {photo.author} · {photo.license}
    </a>
  );
}
