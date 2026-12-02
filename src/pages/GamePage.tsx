import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  Layers,
  PencilLine,
  MapPin,
} from "lucide-react";

import { GameContext } from "../context/GameProvider";
import type { GameMode } from "../types/game";

import Flag from "../components/game/Flag";
import Scoreboard from "../components/game/ScoreBoard";
import Timer from "../components/game/Timer";
import MultipleChoiceForm from "../components/game/MultipleChoiceForm";
import HardGuessForm from "../components/game/HardGuessForm";
import AnswerFeedback from "../components/game/AnswerFeedback";
import "./GamePage.css";

const gameModeDetails: Record<
  GameMode,
  { name: string; icon: typeof Layers; className: string }
> = {
  "multiple-choice": {
    name: "Multiple Choice",
    icon: Layers,
    className: "mode-theme--multiple-choice",
  },
  hard: {
    name: "Modo Experto",
    icon: PencilLine,
    className: "mode-theme--hard",
  },
  capitals: {
    name: "Capitales",
    icon: MapPin,
    className: "mode-theme--capitals",
  },
};

const GamePage = () => {
  const gameState = useContext(GameContext);
  const navigate = useNavigate();

  if (!gameState) throw new Error("GamePage must be used inside GameProvider");

  const { gameStatus, gameMode, currentCapitalCountry } = gameState;

  useEffect(() => {
    if (gameStatus === "finished") navigate("/results");
  }, [gameStatus, navigate]);

  const selectedModeDetails = gameModeDetails[gameMode];
  const SelectedModeIcon = selectedModeDetails.icon;

  return (
    <main className="game-layout fade-in">

      {/* ── HUD ── */}
      <header className="game-top-bar">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="game-exit-btn"
          aria-label="Volver al menú principal"
        >
          <ChevronLeft size={15} strokeWidth={2.5} />
          <span>Menú</span>
        </button>

        <div className={`game-mode-indicator ${selectedModeDetails.className}`}>
          <SelectedModeIcon size={14} strokeWidth={2} />
          <span>{selectedModeDetails.name}</span>
        </div>

        <div className="game-hud-right">
          <Scoreboard />
          <Timer />
        </div>
      </header>

      {/* ── Capitals: full-width card ── */}
      {gameMode === "capitals" && (
        <>
          <section className="capital-challenge-card" aria-label="Pregunta sobre capitales">
            <span className="capital-challenge-kicker">Geografía &amp; Capitales</span>
            <h2 className="capital-question">
              ¿Cuál es la capital de
              <span className="capital-country-name">
                {currentCapitalCountry?.name ?? "Cargando..."}
              </span>
            </h2>
          </section>
          <MultipleChoiceForm />
          <AnswerFeedback />
        </>
      )}

      {/* ── Flag modes: side-by-side ── */}
      {gameMode !== "capitals" && (
        <div className="game-arena">
          <div className="game-arena-left">
            <p className="game-question-label">¿A qué país pertenece esta bandera?</p>
            <Flag />
            <AnswerFeedback />
          </div>

          <div className="game-arena-right">
            {gameMode === "multiple-choice" && <MultipleChoiceForm />}
            {gameMode === "hard" && <HardGuessForm />}
          </div>
        </div>
      )}

    </main>
  );
};

export default GamePage;
