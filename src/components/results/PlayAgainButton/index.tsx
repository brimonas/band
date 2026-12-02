import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { RotateCcw } from "lucide-react";

import { GameContext } from "../../../context/GameProvider";
import "./PlayAgainButton.css";

const PlayAgainButton = () => {
  const gameState = useContext(GameContext);
  const navigate = useNavigate();

  if (!gameState) {
    throw new Error("PlayAgainButton must be used inside GameProvider");
  }

  const { startGame } = gameState;

  const restartGame = () => {
    startGame();
    navigate("/game");
  };

  return (
    <button
      type="button"
      onClick={restartGame}
      className="play-again-btn"
      aria-label="Jugar otra partida"
    >
      <RotateCcw size={16} strokeWidth={2} />
      <span>Jugar de Nuevo</span>
    </button>
  );
};

export default PlayAgainButton;
