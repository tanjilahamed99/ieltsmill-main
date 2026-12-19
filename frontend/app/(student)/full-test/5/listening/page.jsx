import MainListeningTest from "@/components/Test/Listening/MainListeningPage";
import { listening10Questions } from "@/mock/listening/listening10";
import ExamFrame from "@/components/Test/ExamFrame";

const AUDIO_SRC = "/listening-test-10.mp3";

const ListeningTest = () => {
  return (
    <ExamFrame>
    <MainListeningTest
      AUDIO_SRC={AUDIO_SRC}
      listeningQuestions={listening10Questions}
      testId={5}
    />
    </ExamFrame>
  );
};

export default ListeningTest;
