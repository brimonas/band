import type { Country } from "../types/game";

export const getRandomCountry = (countryList: Country[]): Country => {
  const randomPosition = Math.floor(Math.random() * countryList.length);

  return countryList[randomPosition];
};

export const shuffle = <T>(items: T[]): T[] => {
  const shuffledItems = [...items];

  for (let position = shuffledItems.length - 1; position > 0; position--) {
    const swapPosition = Math.floor(Math.random() * (position + 1));

    [shuffledItems[position], shuffledItems[swapPosition]] = [
      shuffledItems[swapPosition],
      shuffledItems[position],
    ];
  }

  return shuffledItems;
};