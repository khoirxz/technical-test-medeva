import { Link, Outlet } from "@tanstack/react-router";
import { useAuthStore } from "../stores/authStore";

export function RootLayout() {
  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="border-b border-gray-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link className="font-semibold" to="/kategori-ruangan">
            Medeva
          </Link>
          <div className="flex items-center gap-3 text-sm">
            {user ? <span>{user.namaLengkap}</span> : null}
            {user ? (
              <button
                className="rounded-md border border-gray-300 px-3 py-2"
                onClick={clearAuth}
                type="button"
              >
                Keluar
              </button>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </div>
        </nav>
      </header>
      <Outlet />
    </div>
  );
}
