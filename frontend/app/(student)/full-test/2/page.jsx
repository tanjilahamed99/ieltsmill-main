import TestMainPage from "@/components/Test/TestMain/TestMain";
import { listening7Answers } from "@/mock/listening/listening7";
import { READING4_ANSWER_KEY } from "@/mock/Reading/Reading4";
import ExamFrame from "@/components/Test/ExamFrame";

export default function MockTestDetailPage() {
  return (
    <ExamFrame>
    <>
      <TestMainPage
        testId={2}
        listeningAnswer={listening7Answers}
        readingAnswer={READING4_ANSWER_KEY}
      />
    </>
    </ExamFrame>
  );
}
