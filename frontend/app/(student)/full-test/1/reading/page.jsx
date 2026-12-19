import ReadingMainPage from "@/components/Test/Reading/ReadingMainPage";
import { Reading6Passage } from "@/mock/Reading/Reading6";
import React from "react";
import ExamFrame from "@/components/Test/ExamFrame";

const ReadingTest = () => {
  return (
    <ExamFrame>
    <div>
      <ReadingMainPage testId={1} ReadingPassage={Reading6Passage} />
    </div>
    </ExamFrame>
  );
};

export default ReadingTest;
