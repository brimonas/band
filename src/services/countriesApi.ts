import type { Country } from "../types/game";

const API_URL = "https://countriesnow.space/api/v0.1/countries/flag/images";

export const getCountries = async (): Promise<Country[]> => {
  const apiResponse = await fetch(API_URL);
  if (!apiResponse.ok) {
    throw new Error("Failed to fetch countries");
  }
  const responseBody = await apiResponse.json();
  return responseBody.data;
};
