import { Navigate } from '@tanstack/react-router'
import type { PropsWithChildren } from 'react'
import { useAuthStore } from '../stores/authStore'

export function ProtectedRoute({ children }: PropsWithChildren) {
  const token = useAuthStore((state) => state.token)

  if (!token) {
    return <Navigate to="/login" />
  }

  return <>{children}</>
}
