import type { Metadata } from "next";
import QuizFlow from "@/components/QuizFlow";

export const metadata: Metadata = {
  title: "여행 취향 테스트",
  description: "7개 질문에 답하고 나와 가장 잘 맞는 국내 여행지를 찾아보세요.",
};

export default function QuizPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 pt-8 pb-20 sm:px-6 sm:pt-12">
      <QuizFlow />
    </div>
  );
}
