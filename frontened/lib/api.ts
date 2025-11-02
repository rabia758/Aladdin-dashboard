export const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export async function fetchIndicators(countryCode: string, indicator: string) {
  const res = await fetch(`${API_URL}/indicators?country=${encodeURIComponent(countryCode)}&indicator=${encodeURIComponent(indicator)}`);
  if (!res.ok) throw new Error('Failed to fetch indicators');
  return res.json();
}
