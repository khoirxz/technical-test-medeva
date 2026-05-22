import { createRootRoute, createRoute } from '@tanstack/react-router'
import { AppLayout } from '@/layouts/AppLayout'
import { RootLayout } from '@/layouts/RootLayout'

export const rootRoute = createRootRoute({ component: RootLayout })

export const appLayoutRoute = createRoute({
  getParentRoute: () => rootRoute,
  id: 'app',
  component: AppLayout,
})
