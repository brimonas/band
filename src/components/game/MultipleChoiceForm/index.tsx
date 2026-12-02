import { useContext, useState } from "react";
import { GameContext } from "../../../context/GameProvider";
import "./MultipleChoiceForm.css";

const optionLetters = ["A", "B", "C", "D"];

const MultipleChoiceForm = () => {
  const gameState = useContext(GameContext);
  const [chosenOption, setChosenOption] = useState<string | null>(null);

  if (!gameState) {
    throw new Error("MultipleChoiceForm must be used inside GameProvider");
  }

  const { options, submitAnswer, isAnswering, feedback, gameMode } = gameState;
  const isCapitals = gameMode === "capitals";

  const chooseAnswer = (optionText: string) => {
    setChosenOption(optionText);
    submitAnswer(optionText);
  };

  return (
    <div
      className={`multiple-choice-grid ${isCapitals ? "multiple-choice-grid--capitals" : ""}`}
      role="group"
      aria-label="Opciones de respuesta"
    >
      {options.map((optionText, optionIndex) => {
        const isChosen = chosenOption === optionText;
        const optionLetter = optionLetters[optionIndex] ?? String(optionIndex + 1);

        let answerStateClass = "";
        if (isChosen && isAnswering) {
          if (feedback === "correct")   answerStateClass = "choice-correct";
          else if (feedback === "incorrect") answerStateClass = "choice-incorrect";
          else                          answerStateClass = "choice-selected";
        }

        return (
          <button
            key={optionText}
            type="button"
            onClick={() => chooseAnswer(optionText)}
            disabled={isAnswering}
            className={`choice-button ${answerStateClass}`}
          >
            <span className="choice-badge" aria-hidden="true">
              {optionLetter}
            </span>
            <span className="choice-label">{optionText}</span>
          </button>
        );
      })}
    </div>
  );
};

export default MultipleChoiceForm;
