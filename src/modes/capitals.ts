import type { CountryCapital } from "../types/game";

import { shuffle } from "../utils/gameUtils";

export interface CapitalsQuestion {
  country: CountryCapital;
  options: string[];
}

export const generateCapitalsQuestion = (
  countries: CountryCapital[]
): CapitalsQuestion => {
  if (countries.length < 4) {
    throw new Error("Se necesitan al menos cuatro países para jugar");
  }

  const targetCountry = countries[Math.floor(Math.random() * countries.length)];

  const distractorCapitals = shuffle(
    countries
      .filter((candidateCountry) => candidateCountry.name !== targetCountry.name)
      .map((candidateCountry) => candidateCountry.capital)
      .filter((capitalName) => capitalName !== targetCountry.capital)
  ).slice(0, 3);

  return {
    country: targetCountry,
    options: shuffle([targetCountry.capital, ...distractorCapitals]),
  };
};
