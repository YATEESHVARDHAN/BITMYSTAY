// Placeholder API client. Swap baseURL and add real fetch/axios calls
// when a backend is available. All current api/* modules read from
// src/data mock files so the UI is fully functional standalone.
export const API_BASE_URL = 'https://api.bidmystay.com';

export async function apiRequest<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, options);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  return res.json();
}