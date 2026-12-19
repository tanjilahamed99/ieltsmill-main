import { WRITING8_MAP, WRITING8_PART } from "@/mock/Writing/Writing8";

import MainWritingPage from "@/components/Test/Writing/MainWritingPage";
import ExamFrame from "@/components/Test/ExamFrame";

export default function Writing() {
  return (
    <ExamFrame>
    <MainWritingPage
      testId={3}
      WRITING_PART={WRITING8_PART}
      WRITING_MAP={WRITING8_MAP}
    />
    </ExamFrame>
  );
}
