import type { Movie } from "@/types/movie";
import Image from "next/image";
import Link from "next/link";

interface MovieCardProps {
  movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  return (
    <Link
      href={`/movies/${movie.id}`}
      className="block rounded-lg overflow-hidden border border-gray-700"
    >
      {movie.poster_path && (
        <Image
          src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
          alt={movie.title}
          width={500}
          height={750}
          className="w-full aspect-[2/3] object-cover"
        />
      )}

      <div className="p-3">
        <h2 className="font-semibold truncate">{movie.title}</h2>
        <p className="text-sm text-yellow-500">
          ★ {movie.vote_average.toFixed(1)}
        </p>
        <p className="textsm text-gray-500">
          Release Date: {movie.release_date}
        </p>
      </div>
    </Link>
  );
}
