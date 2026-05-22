import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router'
import { ProtectedRoute } from './components/ProtectedRoute'
import { RootLayout } from './layouts/RootLayout'
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { RoomsPage } from './pages/RoomsPage'

const rootRoute = createRootRoute({ component: RootLayout })

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
})

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

const roomsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/kategori-ruangan',
  component: () => (
    <ProtectedRoute>
      <RoomsPage />
    </ProtectedRoute>
  ),
})

const routeTree = rootRoute.addChildren([indexRoute, loginRoute, roomsRoute])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
