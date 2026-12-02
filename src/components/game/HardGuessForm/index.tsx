import { useContext, useState, useRef, useEffect } from "react";
import { SkipForward } from "lucide-react";

import { GameContext } from "../../../context/GameProvider";
import "./HardGuessForm.css";

const HardGuessForm = () => {
  const gameState = useContext(GameContext);
  const [answerText, setAnswerText] = useState("");
  const countryInputRef = useRef<HTMLInputElement>(null);

  if (!gameState) {
    throw new Error("HardGuessForm must be used within GameProvider");
  }

  const {
    submitAnswer,
    skipQuestion,
    isAnswering,
    currentCountry,
  } = gameState;

  // Auto-focus input when a new country appears
  useEffect(() => {
    if (!isAnswering && countryInputRef.current) {
      countryInputRef.current.focus();
    }
  }, [currentCountry, isAnswering]);

  const submitCountryGuess = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!answerText.trim() || isAnswering) return;

    submitAnswer(answerText);
    setAnswerText("");
  };

  const skipCountryQuestion = () => {
    if (isAnswering) return;

    setAnswerText("");
    skipQuestion();
  };

  return (
    <form className="hard-guess-form" onSubmit={submitCountryGuess}>
      <input
        ref={countryInputRef}
        className="hard-guess-input"
        type="text"
        value={answerText}
        onChange={(event) => setAnswerText(event.target.value)}
        placeholder="Escribí el nombre del país..."
        disabled={isAnswering}
        autoComplete="off"
        aria-label="Nombre del país"
      />

      <div className="hard-buttons-row">
        <button
          type="submit"
          className="hard-btn-submit"
          disabled={!answerText.trim() || isAnswering}
        >
          <span>Adivinar</span>
        </button>

        <button
          type="button"
          onClick={skipCountryQuestion}
          className="hard-btn-skip"
          disabled={isAnswering}
          title="Saltar a la siguiente bandera restando 1 punto"
        >
          <SkipForward size={15} strokeWidth={2} />
          <span>Saltar</span>
          <span className="skip-penalty">(-1 pto)</span>
        </button>
      </div>

      <span className="hard-helper-text">
        Presioná <strong>Enter</strong> para enviar la respuesta.
      </span>
    </form>
  );
};

export default HardGuessForm;
