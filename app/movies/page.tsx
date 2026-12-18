import { fetchTMDB } from "@/lib/tmdb";
import { MovieResponse } from "@/types/movie";
import MovieCard from "@/components/MovieCard";

interface MoviesPageProps {
  searchParams: Promise<{ query?: string | string[] }>;
}

export default async function MoviesPage({ searchParams }: MoviesPageProps) {
  const { query } = await searchParams;

  const searchQuery = typeof query === "string" ? query.trim() : "";

  // Early return
  if (!searchQuery) {
    return (
      <main className="p-6">
        <h1>Search for a movie</h1>
      </main>
    );
  }

  const movies = await fetchTMDB<MovieResponse>(
    `/search/movie?query=${encodeURIComponent(searchQuery)}`,
  );

  if (movies.results.length === 0) {
    return (
      <main className="p-6 text-center">
        <h1 className="text-2xl font-bold">No movies found</h1>
        <p>Try searching for a different movie</p>
      </main>
    );
  }

  return (
    <main className="p-6">
      <h1>Search results for "{searchQuery}"</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
        {movies.results.map((movie) => {
          return <MovieCard key={movie.id} movie={movie} />;
        })}
      </div>
    </main>
  );
}
