import { useContext, useState, useRef, useEffect } from "react";
import { SkipForward, CornerDownLeft } from "lucide-react";

import { GameContext } from "../../../context/GameProvider";
import "./HardGuessForm.css";

/** Build an array of letter-slots from the country name.
 *  Spaces in the name become visible gap separators,
 *  letters become blank underscores. */
const buildSlots = (name: string): Array<{ char: " " | "_" }> =>
  name.split("").map((c) => ({ char: c === " " ? " " : "_" }));

const HardGuessForm = () => {
  const gameState = useContext(GameContext);
  const [answerText, setAnswerText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  if (!gameState) {
    throw new Error("HardGuessForm must be used within GameProvider");
  }

  const { submitAnswer, skipQuestion, isAnswering, currentCountry } = gameState;

  // Auto-focus on new country
  useEffect(() => {
    if (!isAnswering) inputRef.current?.focus();
  }, [currentCountry, isAnswering]);

  // Reset typed text when the country changes
  useEffect(() => {
    setAnswerText("");
  }, [currentCountry]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!answerText.trim() || isAnswering) return;
    submitAnswer(answerText);
    setAnswerText("");
  };

  const handleSkip = () => {
    if (isAnswering) return;
    setAnswerText("");
    skipQuestion();
  };

  const countryName = currentCountry?.name ?? "";
  const slots = buildSlots(countryName);
  const letterCount = countryName.replace(/ /g, "").length;

  return (
    <div className="hard-guess-wrap">

      {/* Letter hint */}
      <div className="hard-hint-block" aria-label={`El país tiene ${letterCount} letras`}>
        <span className="hard-hint-label">{letterCount} letras</span>
        <div className="hard-slots">
          {slots.map((slot, i) =>
            slot.char === " " ? (
              <span key={i} className="hard-slot-space" aria-hidden="true" />
            ) : (
              <span key={i} className="hard-slot" aria-hidden="true" />
            )
          )}
        </div>
      </div>

      {/* Input form */}
      <form className="hard-guess-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          className="hard-guess-input"
          type="text"
          value={answerText}
          onChange={(e) => setAnswerText(e.target.value)}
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
            <CornerDownLeft size={15} strokeWidth={2.5} />
            <span>Adivinar</span>
          </button>

          <button
            type="button"
            onClick={handleSkip}
            className="hard-btn-skip"
            disabled={isAnswering}
            title="Saltar resta 1 punto"
          >
            <SkipForward size={14} strokeWidth={2} />
            <span>Saltar</span>
            <span className="skip-penalty">−1</span>
          </button>
        </div>

        <span className="hard-helper-text">
          Presioná <strong>Enter</strong> para confirmar
        </span>
      </form>
    </div>
  );
};

export default HardGuessForm;
