import { useContext } from "react";
import { GameContext } from "../../../context/GameProvider";
import "./Timer.css";

const TOTAL_TIME = 60;

const Timer = () => {
  const gameState = useContext(GameContext);

  if (!gameState) {
    throw new Error("Timer must be used inside GameProvider");
  }

  const { timeLeft } = gameState;

  const pct = Math.max(0, (timeLeft / TOTAL_TIME) * 100);
  const isCritical = timeLeft <= 10;
  const isWarning  = timeLeft <= 20 && timeLeft > 10;

  return (
    <div
      className={`timer-bar-wrap ${isCritical ? "is-critical" : ""} ${isWarning ? "is-warning" : ""}`}
      role="timer"
      aria-label={`Tiempo restante: ${timeLeft} segundos`}
    >
      <div className="timer-bar-row">
        <span className="timer-bar-label">Tiempo</span>
        <span className="timer-bar-value">{timeLeft}s</span>
      </div>
      <div className="timer-bar-track">
        <div
          className="timer-bar-fill"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export default Timer;
