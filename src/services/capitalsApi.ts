import type { CountryCapital } from "../types/game";

const API_URL =
  "https://countriesnow.space/api/v0.1/countries/capital";

interface CapitalsApiResponse {
  error: boolean;
  msg: string;
  data: CountryCapital[];
}

export const getCountriesWithCapitals = async (): Promise<CountryCapital[]> => {
  const apiResponse = await fetch(API_URL);

  if (!apiResponse.ok) {
    throw new Error("No se pudieron cargar los países y sus capitales");
  }

  const responseBody: CapitalsApiResponse = await apiResponse.json();

  if (responseBody.error) {
    throw new Error(responseBody.msg);
  }

  return responseBody.data.filter(
    (countryRecord) => countryRecord.name.trim() && countryRecord.capital.trim()
  );
};
