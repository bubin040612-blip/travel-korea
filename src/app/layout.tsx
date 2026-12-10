import type { Metadata, Viewport } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import Link from "next/link";
import NavBar from "@/components/NavBar";
import "./globals.css";

const sans = Noto_Sans_KR({
  variable: "--font-noto-sans-kr",
  weight: ["400", "500", "700", "900"],
  display: "swap",
  preload: false,
});

const serif = Noto_Serif_KR({
  variable: "--font-noto-serif-kr",
  weight: ["700", "900"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "트레블코리아 — 취향 테스트로 찾는 국내 여행지",
    template: "%s | 트레블코리아",
  },
  description:
    "7개 질문에 답하면 국내 여행지 20곳 중 나와 가장 잘 맞는 곳을 매칭률과 이유와 함께 추천해 드려요. 1박 2일 코스, 예산 계산기, 준비물 체크리스트까지.",
  applicationName: "트레블코리아",
  keywords: ["국내 여행 추천", "여행지 추천", "1박 2일 여행", "여행 취향 테스트", "대학생 여행"],
  openGraph: {
    title: "트레블코리아 — 취향 테스트로 찾는 국내 여행지",
    description: "7개 질문이면 충분해요. 나에게 맞는 국내 여행지를 찾아보세요.",
    locale: "ko_KR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f4ee",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only rounded-full bg-ink px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          본문으로 건너뛰기
        </a>
        <NavBar />
        <main id="main" className="w-full flex-1">
          {children}
        </main>
        <footer className="border-t border-line bg-sand/50">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <p className="font-serif text-base font-black text-ink">트레블코리아</p>
              <p className="mt-1">취향 테스트로 찾는 국내 여행지 추천 서비스</p>
            </div>
            <div className="space-y-1 sm:text-right">
              <p>
                <Link href="/quiz" className="font-semibold text-ink underline-offset-4 hover:underline">
                  취향 테스트
                </Link>
                {" · "}
                <Link href="/destinations" className="font-semibold text-ink underline-offset-4 hover:underline">
                  여행지
                </Link>
                {" · "}
                <Link href="/my-trips" className="font-semibold text-ink underline-offset-4 hover:underline">
                  내 여행
                </Link>
              </p>
              <p className="text-xs">
                여행지 정보는 참고용이에요. 운영 시간과 요금은 방문 전에 확인하세요. 찜과 계획은 이 브라우저에만
                저장돼요.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
