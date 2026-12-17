import { fetchTMDB } from "@/lib/tmdb";
import type { MovieResponse } from "@/types/movie";
import MovieCard from "@/components/MovieCard";

export default async function Home() {
  const data = await fetchTMDB<MovieResponse>("/movie/popular");

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold mb-6">Popular Movies</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 gap-5">
        {data.results.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </main>
  );
}
