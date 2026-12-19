import MainListeningTest from "@/components/Test/Listening/MainListeningPage";
import { listening9Questions } from "@/mock/listening/listening9";
import ExamFrame from "@/components/Test/ExamFrame";

const AUDIO_SRC = "/listening-test-9.mp3";

const ListeningTest = () => {
  return (
    <ExamFrame>
    <MainListeningTest
      AUDIO_SRC={AUDIO_SRC}
      listeningQuestions={listening9Questions}
      testId={4}
    />
    </ExamFrame>
  );
};

export default ListeningTest;
