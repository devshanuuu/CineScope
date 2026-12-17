import { fetchTMDB } from "@/lib/tmdb";
import type { MovieDetails } from "@/types/movie";
import type { Metadata } from "next";

interface MovieDetailsProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: MovieDetailsProps): Promise<Metadata> {
  const { id } = await params;

  const movie = await fetchTMDB<MovieDetails>(`/movie/${id}`);

  return {
    title: `${movie.title} | CineScope`,
    description: movie.overview,
  };
}

export default async function MoviesDetailsPage({ params }: MovieDetailsProps) {
  const { id } = await params;

  const movie = await fetchTMDB<MovieDetails>(`/movie/${id}`);

  return (
    <main className="p-6">
      <h1 className="text-3xl font-bold">{movie.title}</h1>
      <p>{movie.tagline}</p>
      <p>Rating: {movie.vote_average.toFixed(1)}</p>
      <p>Release Date: {movie.release_date}</p>
      <p>Status: {movie.status}</p>

      <p>
        Genres:{" "}
        {movie.genres
          .map((genre) => {
            genre.name;
          })
          .join(",")}
      </p>

      <h2 className="text-xl font-semibold mt-4">Overview</h2>

      <p>{movie.overview}</p>
    </main>
  );
}
