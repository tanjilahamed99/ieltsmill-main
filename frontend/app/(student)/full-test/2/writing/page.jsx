import { WRITING7_BAR, WRITING7_PART } from "@/mock/Writing/Writing7";

import MainWritingPage from "@/components/Test/Writing/MainWritingPage";
import ExamFrame from "@/components/Test/ExamFrame";

export default function Writing() {
  return (
    <ExamFrame>
    <MainWritingPage
      testId={2}
      WRITING_PART={WRITING7_PART}
      WRITING_BAR={WRITING7_BAR}
    />
    </ExamFrame>
  );
}
