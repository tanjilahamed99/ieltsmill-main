import ReadingMainPage from "@/components/Test/Reading/ReadingMainPage";
import { Reading7Passage } from "@/mock/Reading/Reading7";
import React from "react";
import ExamFrame from "@/components/Test/ExamFrame";

const ReadingTest = () => {
  return (
    <ExamFrame>
    <div>
      <ReadingMainPage testId={2} ReadingPassage={Reading7Passage} />
    </div>
    </ExamFrame>
  );
};

export default ReadingTest;