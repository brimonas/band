import type { Country, MultipleChoiceQuestion } from "../types/game";
import { getRandomCountry, shuffle } from "../utils/gameUtils";

export const generateMultipleChoiceQuestion = (
  countries: Country[]
): MultipleChoiceQuestion => {
  // Elegir país correcto
  const targetCountry = getRandomCountry(countries);

  // Elegir 3 países incorrectos
  const distractorCountries = shuffle(
    countries.filter((country) => country.name !== targetCountry.name)
  ).slice(0, 3);

  // Crear y mezclar las opciones
  const answerOptions = shuffle([
    targetCountry.name,
    ...distractorCountries.map((country) => country.name),
  ]);

  // Devolver la pregunta
  return {
    country: targetCountry,
    options: answerOptions,
  };
};