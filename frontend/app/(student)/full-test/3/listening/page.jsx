import MainListeningTest from "@/components/Test/Listening/MainListeningPage";
import { listening8Questions } from "@/mock/listening/listening8";
import ExamFrame from "@/components/Test/ExamFrame";

const AUDIO_SRC = "/listening-test-8.mp3";

const ListeningTest = () => {
  return (
    <ExamFrame>
    <MainListeningTest
      AUDIO_SRC={AUDIO_SRC}
      listeningQuestions={listening8Questions}
      testId={3}
    />
    </ExamFrame>
  );
};

export default ListeningTest;
