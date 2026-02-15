import type { Destination } from "../components/DestinationCard";

const BASE_URL = "http://localhost:4000";

export async function getPopularDestinations(): Promise<Destination[]> {
  const res = await fetch(`${BASE_URL}/destinations/popular?limit=10`);
  if (!res.ok) throw new Error("Failed to load destinations");
  return res.json();
}

export async function searchDestinations(query: string): Promise<Destination[]> {
  const res = await fetch(
    `${BASE_URL}/destinations/search?q=${encodeURIComponent(query)}&limit=50`
  );
  if (!res.ok) throw new Error("Failed to search destinations");
  return res.json();
}
