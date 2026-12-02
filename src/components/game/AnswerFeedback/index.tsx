import { useContext } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

import { GameContext } from "../../../context/GameProvider";
import "./AnswerFeedback.css";

const AnswerFeedback = () => {
  const gameState = useContext(GameContext);

  if (!gameState) {
    throw new Error("AnswerFeedback must be used inside GameProvider");
  }

  const { feedback } = gameState;

  if (!feedback) {
    return <div className="answer-feedback-spacer" aria-hidden="true" />;
  }

  const answerWasCorrect = feedback === "correct";

  return (
    <div
      className={`answer-feedback ${answerWasCorrect ? "feedback-correct" : "feedback-incorrect"}`}
      role="status"
      aria-live="polite"
    >
      {answerWasCorrect ? (
        <CheckCircle2 size={18} strokeWidth={2.5} className="feedback-icon" />
      ) : (
        <XCircle size={18} strokeWidth={2.5} className="feedback-icon" />
      )}
      <span className="feedback-text">
        {answerWasCorrect ? "Respuesta correcta (+1 punto)" : "Respuesta incorrecta"}
      </span>
    </div>
  );
};

export default AnswerFeedback;
