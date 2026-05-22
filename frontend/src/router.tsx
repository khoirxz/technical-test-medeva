import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AppLayout } from './layouts/AppLayout'
import { RootLayout } from './layouts/RootLayout'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RoomsPage } from './pages/RoomsPage'

const rootRoute = createRootRoute({ component: RootLayout })

const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app',
  component: AppLayout,
})

const indexRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/',
  component: () => (
    <ProtectedRoute>
      <HomePage />
    </ProtectedRoute>
  ),
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

const rawatInapRoute = createRoute({
  getParentRoute: () => appLayoutRoute,
  path: '/rawat-inap',
  component: () => (
    <ProtectedRoute>
      <RoomsPage />
    </ProtectedRoute>
  ),
})

const routeTree = rootRoute.addChildren([
  appLayoutRoute.addChildren([indexRoute, rawatInapRoute]),
  loginRoute,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
