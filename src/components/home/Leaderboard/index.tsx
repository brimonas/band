import { useContext } from "react";
import { Trophy } from "lucide-react";

import { GameContext } from "../../../context/GameProvider";
import { getLeaderboardByMode } from "../../../services/leaderboardStorage";
import type { GameMode } from "../../../types/game";
import "./Leaderboard.css";

const gameModeLabels: Record<GameMode, string> = {
  "multiple-choice": "Multiple Choice",
  hard: "Modo Experto",
  capitals: "Capitales",
};

const Leaderboard = () => {
  const gameState = useContext(GameContext);

  if (!gameState) {
    throw new Error("Leaderboard must be used inside GameProvider");
  }
  const { gameMode } = gameState;

  const rankedPlayers = getLeaderboardByMode(gameMode);

  return (
    <div className="leaderboard-card">
      <div className="leaderboard-header">
        <div className="leaderboard-header__titles">
          <h2 className="leaderboard-title">Tabla de Posiciones</h2>
          <span className="leaderboard-subtitle">
            Modalidad actual: <strong>{gameModeLabels[gameMode]}</strong>
          </span>
        </div>
      </div>

      {rankedPlayers.length === 0 ? (
        <div className="leaderboard-empty">
          <Trophy size={32} strokeWidth={1.5} className="leaderboard-empty__icon" />
          <p className="leaderboard-empty__text">
            No hay puntuaciones registradas en {gameModeLabels[gameMode]}.
          </p>
          <span className="leaderboard-empty__hint">
            Completá una partida para inaugurar la tabla.
          </span>
        </div>
      ) : (
        <ul className="leaderboard-list">
          {rankedPlayers.slice(0, 10).map((playerEntry, playerIndex) => (
            <li
              key={`${playerEntry.name}-${playerIndex}`}
              className={`leaderboard-item ${playerIndex < 3 ? "is-top-tier" : ""}`}
            >
              <div className="leaderboard-item__player">
                <span className={`rank-indicator rank-${playerIndex + 1}`}>
                  {playerIndex + 1}
                </span>
                <span className="player-name">{playerEntry.name}</span>
              </div>
              <div className="leaderboard-item__score">
                <strong>{playerEntry.score}</strong>
                <span className="score-label">pts</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Leaderboard;
