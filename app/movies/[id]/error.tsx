"use client";

interface ErrorProps {
  error: Error;
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorProps) {
  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold">Something went wrong</h1>

      <p className="mt-4">Unable to load movie details.</p>

      <button
        onClick={() => reset()}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Try Again
      </button>
    </main>
  );
}
