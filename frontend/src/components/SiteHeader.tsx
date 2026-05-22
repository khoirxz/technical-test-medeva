import { Link } from "@tanstack/react-router";
import { SidebarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useSidebar } from "@/components/ui/sidebar";

import { useAuthStore } from "../stores/authStore";

export function SiteHeader() {
  const { toggleSidebar } = useSidebar();

  const user = useAuthStore((state) => state.user);
  const clearAuth = useAuthStore((state) => state.clearAuth);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="flex justify-between h-(--header-height) w-full items-center gap-2 px-4">
        <div className="flex items-center gap-2">
          <Button
            className="h-8 w-8"
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
          >
            <SidebarIcon />
          </Button>
          <Link className="font-semibold" to="/">
            Medeva
          </Link>
        </div>
        <Link className="font-semibold" to="/">
          Medeva
        </Link>
        <div className="flex items-center gap-3 text-sm">
          {user ? (
            <div className="flex items-center gap-3 text-sm">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-4"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                />
              </svg>

              <span>{user.namaLengkap}</span>
            </div>
          ) : null}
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
      </div>
    </header>
  );
}
