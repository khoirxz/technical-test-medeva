import { Link } from "@tanstack/react-router";
import Navbar from "../components/Navbar";

export function HomePage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4">
      <Navbar />
      <h1 className="text-3xl font-semibold text-gray-900">
        Room Category Management
      </h1>
      <p className="mt-3 text-gray-600">
        Boilerplate routing untuk login dan daftar kategori ruangan.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white"
          to="/login"
        >
          Login
        </Link>
        <Link
          className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium"
          to="/kategori-ruangan"
        >
          Lihat Ruangan
        </Link>
      </div>
    </main>
  );
}
