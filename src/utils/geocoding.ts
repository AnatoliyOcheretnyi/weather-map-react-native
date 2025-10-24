export async function fetchJson<T = any>(url: string): Promise<T> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} while fetching ${url}`);
  return res.json();
}

export function filterCitiesOnly(results: any[]): any[] {
  return results.filter((r) => {
    const types: string[] = r.types ?? [];
    return types.includes('locality') || types.includes('administrative_area_level_1');
  });
}

export function parseGeocodeResult(results: any[]): CityCandidate[] {
  return results.map((r, i) => {
    const countryComp = (r.address_components || []).find((c: any) =>
      (c.types || []).includes('country'),
    );
    const nameComp =
      (r.address_components || []).find((c: any) => (c.types || []).includes('locality')) ||
      (r.address_components || []).find((c: any) =>
        (c.types || []).includes('administrative_area_level_1'),
      );

    const country = countryComp?.short_name ?? '';
    const name = nameComp?.long_name ?? r.formatted_address;
    const { lat, lng } = r.geometry.location;

    return {
      id: `${r.place_id}-${i}`,
      name,
      country,
      lat,
      lon: lng,
      formatted: country ? `${name}, ${country}` : name,
    };
  });
}

export type CityCandidate = {
  id: string;
  name: string;
  country: string;
  lat: number;
  lon: number;
  formatted: string;
};
