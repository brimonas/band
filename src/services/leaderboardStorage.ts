import type { GameMode, LeaderboardEntry } from "../types/game";

const STORAGE_KEY = "flag-guess-leaderboard";

export const getLeaderboard = (): LeaderboardEntry[] => {
  const storedEntries = localStorage.getItem(STORAGE_KEY);

  if (!storedEntries) {
    return [];
  }

  return JSON.parse(storedEntries);
};

export const saveLeaderboardEntry = (
  entry: LeaderboardEntry
): void => {
  const leaderboardEntries = getLeaderboard();

  leaderboardEntries.push(entry);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(leaderboardEntries)
  );
};
export const getLeaderboardByMode = (
  selectedMode: GameMode
): LeaderboardEntry[] => {
  const leaderboardEntries = getLeaderboard();

  return leaderboardEntries
    .filter((playerEntry) => playerEntry.mode === selectedMode)
    .sort((leftEntry, rightEntry) => rightEntry.score - leftEntry.score);
};