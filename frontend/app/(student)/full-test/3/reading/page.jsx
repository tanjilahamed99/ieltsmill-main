import ReadingMainPage from "@/components/Test/Reading/ReadingMainPage";
import { Reading8Passage } from "@/mock/Reading/Reading8";
import React from "react";
import ExamFrame from "@/components/Test/ExamFrame";

const ReadingTest = () => {
  return (
    <ExamFrame>
    <div>
      <ReadingMainPage testId={3} ReadingPassage={Reading8Passage} />
    </div>
    </ExamFrame>
  );
};

export default ReadingTest;
