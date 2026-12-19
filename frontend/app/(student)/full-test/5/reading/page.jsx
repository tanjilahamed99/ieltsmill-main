import ReadingMainPage from "@/components/Test/Reading/ReadingMainPage";
import { Reading10Passage } from "@/mock/Reading/Reading10";
import React from "react";
import ExamFrame from "@/components/Test/ExamFrame";

const ReadingTest = () => {
  return (
    <ExamFrame>
    <div>
      <ReadingMainPage testId={5} ReadingPassage={Reading10Passage} />
    </div>
    </ExamFrame>
  );
};

export default ReadingTest;
