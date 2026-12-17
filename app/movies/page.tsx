import { fetchTMDB } from "@/lib/tmdb";
import { MovieResponse } from "@/types/movie";
import MovieCard from "@/components/MovieCard";

interface MoviesPageProps {
  searchParams: Promise<{ query?: string | string[] }>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const { query } = await searchParams;

  return (
    <main className="p-6">
      <h1>Movie Search</h1>
      <p>Search query: {query}</p>
    </main>
  );
}
