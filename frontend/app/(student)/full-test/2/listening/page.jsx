import MainListeningTest from "@/components/Test/Listening/MainListeningPage";
import { listening7Questions } from "@/mock/listening/listening7";
import ExamFrame from "@/components/Test/ExamFrame";

const AUDIO_SRC = "/listening-test-7.mp3";

const ListeningTest = () => {
  return (
    <ExamFrame>
    <MainListeningTest
      AUDIO_SRC={AUDIO_SRC}
      listeningQuestions={listening7Questions}
      testId={2}
    />
    </ExamFrame>
  );
};

export default ListeningTest;
