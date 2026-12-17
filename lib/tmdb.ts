import "server-only";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";

const BASE_URL = "https://api.themoviedb.org/3";

export async function fetchTMDB<T>(endpoint: string): Promise<T> {
  ("use cache");
  cacheLife("hours"); // With cacheLife("hours"), the server cache becomes eligible for revalidation after one hour.

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      Authorization: `Bearer ${process.env.TMDB_ACCESS_TOKEN}`,
      Accept: "application/json",
    },
  });

  if (response.status === 404) {
    notFound();
  }

  if (!response.ok) {
    throw new Error("Failed to fetch TMDB data");
  }

  return response.json();
}
