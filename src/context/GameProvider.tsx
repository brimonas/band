import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { Country, CountryCapital, GameMode } from "../types/game";
import { getCountries } from "../services/countriesApi";
import { getCountriesWithCapitals } from "../services/capitalsApi";
import { generateCapitalsQuestion } from "../modes/capitals";
import { generateMultipleChoiceQuestion } from "../modes/multipleChoice";
import { getRandomCountry } from "../utils/gameUtils";

type SessionStatus = "idle" | "playing" | "finished";
type AnswerFeedback = "correct" | "incorrect" | null;

interface GameContextType {
  countries: Country[];
  currentCountry: Country | null;
  options: string[];
  score: number;
  loading: boolean;
  gameMode: GameMode;
  timeLeft: number;
  gameStatus: SessionStatus;
  feedback: AnswerFeedback;
  isAnswering: boolean;
  countriesWithCapitals: CountryCapital[];
  currentCapitalCountry: CountryCapital | null;
  startGame: () => void;
  nextQuestion: () => void;
  submitAnswer: (answerText: string) => void;
  setGameMode: (mode: GameMode) => void;
  skipQuestion: () => void;
}

export const GameContext = createContext<GameContextType | undefined>(
  undefined
);

interface GameProviderProps {
  children: ReactNode;
}

const GameProvider = ({ children }: GameProviderProps) => {
  const [countryCatalog, setCountryCatalog] = useState<Country[]>([]);
  const [activeCountry, setActiveCountry] = useState<Country | null>(null);
  const [answerOptions, setAnswerOptions] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [activeMode, setActiveMode] = useState<GameMode>("multiple-choice");
  const [secondsRemaining, setSecondsRemaining] = useState(60);
  const [capitalCatalog, setCapitalCatalog] = useState<CountryCapital[]>([]);
  const [activeCapitalCountry, setActiveCapitalCountry] =
    useState<CountryCapital | null>(null);
  const [sessionStatus, setSessionStatus] = useState<SessionStatus>("idle");
  const [answerFeedback, setAnswerFeedback] =
    useState<AnswerFeedback>(null);
  const [isAnswerLocked, setIsAnswerLocked] = useState(false);

  const advanceQuestion = () => {
    if (countryCatalog.length === 0) {
      return;
    }

    switch (activeMode) {
      case "multiple-choice": {
        const generatedQuestion =
          generateMultipleChoiceQuestion(countryCatalog);

        setActiveCountry(generatedQuestion.country);
        setAnswerOptions(generatedQuestion.options);
        setActiveCapitalCountry(null);
        break;
      }

      case "hard": {
        const selectedCountry = getRandomCountry(countryCatalog);

        setActiveCountry(selectedCountry);
        setAnswerOptions([]);
        setActiveCapitalCountry(null);
        break;
      }

      case "capitals": {
        if (capitalCatalog.length < 4) return;

        const generatedQuestion = generateCapitalsQuestion(capitalCatalog);

        setActiveCountry(null);
        setActiveCapitalCountry(generatedQuestion.country);
        setAnswerOptions(generatedQuestion.options);
        break;
      }
    }
  };

  const skipCurrentQuestion = () => {
    if (
      sessionStatus !== "playing" ||
      isAnswerLocked ||
      !activeCountry
    ) {
      return;
    }

    setPoints((previousPoints) => Math.max(0, previousPoints - 1));
    advanceQuestion();
  };

  useEffect(() => {
    const fetchCountryCatalog = async () => {
      try {
        const fetchedCountries = await getCountries();
        setCountryCatalog(fetchedCountries);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchCountryCatalog();
  }, []);

  useEffect(() => {
    const fetchCapitalCatalog = async () => {
      try {
        const fetchedCountries = await getCountriesWithCapitals();
        setCapitalCatalog(fetchedCountries);
      } catch (error) {
        console.error(error);
      }
    };

    fetchCapitalCatalog();
  }, []);

  const beginSession = () => {
    setPoints(0);
    setSecondsRemaining(60);
    setAnswerFeedback(null);
    setIsAnswerLocked(false);
    advanceQuestion();
    setSessionStatus("playing");
  };

  useEffect(() => {
    if (sessionStatus !== "playing") {
      return;
    }

    if (secondsRemaining <= 0) {
      setSessionStatus("finished");
      return;
    }

    const timerId = setInterval(() => {
      setSecondsRemaining((remainingSeconds) => remainingSeconds - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [sessionStatus, secondsRemaining]);

  const checkAnswer = (answerText: string) => {
    if (sessionStatus !== "playing" || isAnswerLocked) {
      return;
    }

    const normalizeText = (text: string) =>
      text.trim().toLocaleLowerCase();

    const correctAnswer =
      activeMode === "capitals"
        ? activeCapitalCountry?.capital
        : activeCountry?.name;

    if (!correctAnswer) {
      return;
    }

    const isCorrect = normalizeText(answerText) === normalizeText(correctAnswer);

    setIsAnswerLocked(true);

    if (isCorrect) {
      setPoints((previousPoints) => previousPoints + 1);
      setAnswerFeedback("correct");
    } else {
      setAnswerFeedback("incorrect");
    }

    setTimeout(() => {
      setAnswerFeedback(null);
      setIsAnswerLocked(false);

      if (isCorrect) {
        advanceQuestion();
      }
    }, 500);
  };

  return (
    <GameContext.Provider
      value={{
        countries: countryCatalog,
        currentCountry: activeCountry,
        options: answerOptions,
        score: points,
        loading: isLoading,
        gameMode: activeMode,
        timeLeft: secondsRemaining,
        gameStatus: sessionStatus,
        feedback: answerFeedback,
        isAnswering: isAnswerLocked,
        countriesWithCapitals: capitalCatalog,
        currentCapitalCountry: activeCapitalCountry,
        startGame: beginSession,
        nextQuestion: advanceQuestion,
        submitAnswer: checkAnswer,
        setGameMode: setActiveMode,
        skipQuestion: skipCurrentQuestion,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export default GameProvider;
