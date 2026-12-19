import ReadingMainPage from "@/components/Test/Reading/ReadingMainPage";
import { Reading9Passage } from "@/mock/Reading/Reading9";
import React from "react";
import ExamFrame from "@/components/Test/ExamFrame";

const ReadingTest = () => {
  return (
    <ExamFrame>
    <div>
      <ReadingMainPage testId={4} ReadingPassage={Reading9Passage} />
    </div>
    </ExamFrame>
  );
};

export default ReadingTest;
