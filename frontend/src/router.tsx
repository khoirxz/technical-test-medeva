import {  createRoute, createRouter } from '@tanstack/react-router'
import { LoginPage } from './pages/LoginPage'
import { rootRoute, appLayoutRoute } from './routes/layouts'
import { generateTanstackRoutes } from './routes/generateRoutes'

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
})

const generatedRoutes = generateTanstackRoutes();

const routeTree = rootRoute.addChildren([
  appLayoutRoute.addChildren([
    ...generatedRoutes,  // ← semua route dari config
  ]),
  loginRoute,
])

export const router = createRouter({ routeTree })

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
