import { useState } from "react";
import * as yup from "yup";
import { useLogin } from "../hooks/useLogin";

const loginSchema = yup.object({
  klinikId: yup.string().required("Klinik ID wajib diisi"),
  email: yup
    .string()
    .email("Format email tidak valid")
    .required("Email wajib diisi"),
  password: yup
    .string()
    .min(6, "Password minimal 6 karakter")
    .required("Password wajib diisi"),
});

type LoginFormErrors = {
  klinikId?: string;
  email?: string;
  password?: string;
};

export function LoginPage() {
  const { login, isPending, isError, error } = useLogin();
  const [showPassword, setShowPassword] = useState(false);
  const [klinikId, setKlinikId] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<LoginFormErrors>({});

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      loginSchema.validateSync({ klinikId, email, password }, { abortEarly: false });
      setErrors({});
      login({ klinikId, email, password });
    } catch (validationError) {
      if (validationError instanceof yup.ValidationError) {
        const fieldErrors: LoginFormErrors = {};
        for (const err of validationError.inner) {
          const field = err.path as keyof LoginFormErrors;
          if (field && !fieldErrors[field]) {
            fieldErrors[field] = err.message;
          }
        }
        setErrors(fieldErrors);
      }
    }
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
          <div className="flex flex-col gap-1">
            <label className="block text-sm text-gray-700 font-semibold">
              Klinik ID <span className="text-red-500">*</span>
            </label>
            <input
              className={`rounded-md border px-3 py-2 ${errors.klinikId ? "border-red-500" : "border-gray-300"}`}
              type="text"
              value={klinikId}
              onChange={(e) => {
                setKlinikId(e.target.value);
                if (errors.klinikId) {
                  setErrors((prev) => ({ ...prev, klinikId: undefined }));
                }
              }}
            />
            {errors.klinikId ? (
              <span className="text-xs text-red-600">{errors.klinikId}</span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1">
            <label className="block text-sm text-gray-700 font-semibold">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              className={`rounded-md border px-3 py-2 ${errors.email ? "border-red-500" : "border-gray-300"}`}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) {
                  setErrors((prev) => ({ ...prev, email: undefined }));
                }
              }}
            />
            {errors.email ? (
              <span className="text-xs text-red-600">{errors.email}</span>
            ) : null}
          </div>

          <div className="flex flex-col gap-1">
            <label className="block text-sm text-gray-700 font-semibold">
              Password <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                className={`w-full rounded-md border px-3 py-2 ${errors.password ? "border-red-500" : "border-gray-300"}`}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: undefined }));
                  }
                }}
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
            {errors.password ? (
              <span className="text-xs text-red-600">{errors.password}</span>
            ) : null}
          </div>

          <div className="space-y-4">
            <span className="text-sm text-gray-600 hover:underline cursor-pointer block">
              Lupa Password?
            </span>

            {isError && error ? (
              <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
                {error.message}
              </p>
            ) : null}

            <button
              className="w-full rounded-md bg-sky-500 shadow-lg px-4 py-4 text-sm font-bold text-white disabled:opacity-60"
              disabled={isPending}
              type="submit"
            >
              {isPending ? "Memproses..." : "Masuk"}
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
