import Link from "next/link";

export default function NotFound() {
  return (
    <main className="p-10 text-center">
      <h1 className="text-3xl font-bold">Movie Not Found</h1>

      <p className="mt-4">The movie you are looking for does not exist.</p>

      <Link href="/" className="text-blue-500">
        Back to Homepage
      </Link>
    </main>
  );
}
