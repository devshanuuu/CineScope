import Link from "next/link";
import SearchBar from "@/components/SearchBar";

export default function NavBar() {
  return (
    <nav className="flex items-center justify-between p-4 border-b">
      <Link href="/" className="text-2xl font-bold">
        CineScope
      </Link>

      <SearchBar />
    </nav>
  );
}
