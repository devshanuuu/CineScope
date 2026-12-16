import { fetchTMDB } from "@/lib/tmdb";
import type { MovieResponse } from "@/types/movie";
import MovieCard from "@/components/MovieCard";

export default async function Home() {
  const data = await fetchTMDB<MovieResponse>("/movie/popular");

  return (
    <main>
      <h1>Popular Movies</h1>

      {data.results.map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </main>
  );
}
