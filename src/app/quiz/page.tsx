import type { Metadata } from "next";
import QuizFlow from "@/components/QuizFlow";
import { container } from "@/lib/ui";

export const metadata: Metadata = {
  title: "여행 취향 테스트",
  description: "7개 질문에 답하고 나와 가장 잘 맞는 국내 여행지를 찾아보세요.",
};

export default function QuizPage() {
  return (
    <div className={`${container} min-h-[calc(100svh-4rem)] pt-12 sm:pt-16`}>
      <QuizFlow />
    </div>
  );
}
