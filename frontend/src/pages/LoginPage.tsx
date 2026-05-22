import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import type { FormEvent } from 'react'
import { login } from '../services/authService'
import { useAuthStore } from '../stores/authStore'

export function LoginPage() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: (response) => {
      setAuth(response.token, response.user)
      void navigate({ to: '/kategori-ruangan' })
    },
  })

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') ?? '')
    const password = String(formData.get('password') ?? '')

    loginMutation.mutate({ email, password })
  }

  return (
    <main className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center px-4">
      <h1 className="text-2xl font-semibold text-gray-900">Login</h1>
      <p className="mt-2 text-sm text-gray-600">Masuk untuk mengelola kategori ruangan.</p>

      <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
        <label className="block text-sm font-medium text-gray-700">
          Email
          <input
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
            name="email"
            type="email"
            required
          />
        </label>

        <label className="block text-sm font-medium text-gray-700">
          Password
          <input
            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
            name="password"
            type="password"
            required
          />
        </label>

        {loginMutation.isError ? (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{loginMutation.error.message}</p>
        ) : null}

        <button
          className="w-full rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          disabled={loginMutation.isPending}
          type="submit"
        >
          {loginMutation.isPending ? 'Memproses...' : 'Masuk'}
        </button>
      </form>
    </main>
  )
}
