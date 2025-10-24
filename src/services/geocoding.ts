import {
  getEnvValue,
  fetchJson,
  filterCitiesOnly,
  parseGeocodeResult,
  CityCandidate,
} from '../utils';

export type GoogleGeocodeResponse = {
  status: string;
  results: any[];
};

const API_KEY = getEnvValue('GOOGLE_MAPS_API_KEY');

export async function searchCities(q: string): Promise<CityCandidate[]> {
  const url = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
    q,
  )}&key=${API_KEY}`;

  const data = await fetchJson<GoogleGeocodeResponse>(url);
  if (data.status !== 'OK' || !Array.isArray(data.results)) return [];

  const cities = filterCitiesOnly(data.results);
  return parseGeocodeResult(cities);
}
