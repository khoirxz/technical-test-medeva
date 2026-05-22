import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useState, type SubmitEvent } from "react";
import { login } from "../services/authService";
import { useAuthStore } from "../stores/authStore";

export function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [showPassword, setShowPassword] = useState(false);

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (response) => {
      setAuth(response.token, response.user);
      void navigate({ to: "/kategori-ruangan" });
    },
  });

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const klinikId = String(formData.get("klinikId") ?? "");
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    loginMutation.mutate({ klinikId, email, password });
  }

  const toggleShowPassword = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4">
      <div className="max-w-xs">
        <h1 className="text-2xl font-semibold text-gray-900">Login</h1>
        <p className="mt-2 text-sm text-gray-600">
          Selamat datang di Medeva! Silahkan login untuk melanjutkan
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <label className="block text-sm text-gray-700 font-semibold">
            Klinik ID <span className="text-red-500">*</span>
            <input
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
              name="klinikId"
              type="text"
              required
            />
          </label>

          <label className="block text-sm text-gray-700 font-semibold">
            Email <span className="text-red-500">*</span>
            <input
              className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
              name="email"
              type="email"
              required
            />
          </label>

          <label htmlFor="Password" className="block text-sm ">
            <span className="text-sm text-gray-700 font-semibold">
              {" "}
              Password <span className="text-red-500">*</span>{" "}
            </span>

            <div className="relative">
              <input
                className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                name="password"
                type={showPassword ? "text" : "password"}
                required
              />

              <span className="absolute inset-y-0 right-2 grid w-8 place-content-center">
                <button
                  type="button"
                  aria-label="Toggle password visibility"
                  className="rounded-full p-1.5 text-gray-700 transition-colors hover:bg-gray-100 cursor-pointer"
                  onClick={toggleShowPassword}
                >
                  {showPassword ? (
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
                        d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                      />
                    </svg>
                  ) : (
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
                        d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
                      />
                    </svg>
                  )}
                </button>
              </span>
            </div>
          </label>

          <div className="space-y-4">
            <span className="text-sm text-gray-600 hover:underline cursor-pointer block">
              Lupa Password?
            </span>

            {loginMutation.isError ? (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                {loginMutation.error.message}
              </p>
            ) : null}

            <button
              className="w-full rounded-md bg-sky-500 shadow-lg px-4 py-4 text-sm font-bold text-white disabled:opacity-60"
              disabled={loginMutation.isPending}
              type="submit"
            >
              {loginMutation.isPending ? "Memproses..." : "Masuk"}
            </button>

            <span className="text-sm text-gray-600 hover:underline cursor-pointer flex gap-1 items-center justify-end">
              Masuk ke medeva apotek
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
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </span>
          </div>
        </form>
      </div>
    </main>
  );
}
