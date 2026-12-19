import TestMainPage from "@/components/Test/TestMain/TestMain";
import { listening6Answers } from "@/mock/listening/listening6";
import { READING4_ANSWER_KEY } from "@/mock/Reading/Reading4";
import ExamFrame from "@/components/Test/ExamFrame";

export default function MockTestDetailPage() {
  return (
    <ExamFrame>
    <>
      <TestMainPage
        testId={1}
        listeningAnswer={listening6Answers}
        readingAnswer={READING4_ANSWER_KEY}
      />
    </>
    </ExamFrame>
  );
}
