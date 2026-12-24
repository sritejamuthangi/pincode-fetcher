// One search for everything:
// - 6-digit Indian PIN codes  -> India Post data (https://api.postalpincode.in)
// - anything else (US ZIP codes, other postal codes, addresses, landmarks)
//                             -> OpenStreetMap (https://nominatim.openstreetmap.org)

export interface Place {
  id: string;
  name: string;
  address: string;
  tags: string[];
  mapsUrl: string;
}

interface PostOffice {
  Name: string;
  BranchType: string;
  DeliveryStatus: string;
  District: string;
  State: string;
  Pincode: string;
}

interface PincodeResponse {
  Status: string;
  PostOffice: PostOffice[] | null;
}

interface OpenStreetMapResult {
  place_id: number;
  name: string;
  display_name: string;
  lat: string;
  lon: string;
}

const INDIAN_PINCODE = /^[1-9][0-9]{5}$/;

const googleMapsUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
  return response.json();
}

async function searchIndianPincode(pincode: string, signal?: AbortSignal): Promise<Place[]> {
  const [result] = await getJson<PincodeResponse[]>(
    `https://api.postalpincode.in/pincode/${pincode}`,
    signal
  );
  if (result?.Status !== 'Success' || !result.PostOffice) return [];

  return result.PostOffice.map((office, index) => {
    const address = `${office.District}, ${office.State} ${office.Pincode}`;
    return {
      id: `${pincode}-${index}`,
      name: office.Name,
      address,
      tags: [office.BranchType, office.DeliveryStatus],
      mapsUrl: googleMapsUrl(`${office.Name} Post Office, ${address}, India`),
    };
  });
}

async function searchWorldwide(query: string, signal?: AbortSignal): Promise<Place[]> {
  const params = new URLSearchParams({ q: query, format: 'jsonv2', limit: '10' });
  const results = await getJson<OpenStreetMapResult[]>(
    `https://nominatim.openstreetmap.org/search?${params}`,
    signal
  );

  return results.map((result) => {
    // e.g. "90210, Los Angeles, California, United States"
    const parts = result.display_name.split(', ');
    // Unnamed places (like a house) start with the house number, so keep the street with it.
    const name = parts.splice(0, result.name ? 1 : 2).join(', ');
    const country = parts.pop();
    return {
      id: String(result.place_id),
      name,
      address: parts.join(', '),
      tags: country ? [country] : [],
      mapsUrl: googleMapsUrl(`${result.lat},${result.lon}`),
    };
  });
}

export async function searchPlaces(query: string, signal?: AbortSignal): Promise<Place[]> {
  const pincode = query.replace(/\s+/g, ''); // allow "110 001"

  // Try India Post first for 6-digit numbers. If it has nothing (or is down),
  // fall back to the worldwide search, which also knows other countries' 6-digit codes.
  if (INDIAN_PINCODE.test(pincode)) {
    const postOffices = await searchIndianPincode(pincode, signal).catch(() => []);
    if (postOffices.length > 0) return postOffices;
  }

  return searchWorldwide(query, signal);
}
