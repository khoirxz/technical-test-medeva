import { createRoute } from "@tanstack/react-router";
import { appLayoutRoute } from './layouts'
import { type ComponentType } from 'react'

import { ProtectedRoute } from "@/components/ProtectedRoute";
import { routeConfig, type RouteConfig } from "./routeConfig";


// Flatten nested config menjadi array 1 dimensi
const flattenRoutes = (configs: RouteConfig[]): RouteConfig[] => {
  return configs.flatMap((config) => {
    if (config.children) {
      return flattenRoutes(config.children)
    }
    return config;
  })
}

export function generateTanstackRoutes() {
  const flatRoutes = flattenRoutes(routeConfig)

  return flatRoutes
    .filter((r): r is RouteConfig & { url: string; component: ComponentType } =>
      !!r.url && !!r.component
    )
    .map((r) => {
      const PageComponent = r.component  // ← simpan ke variable dulu

      return createRoute({
        getParentRoute: () => appLayoutRoute,
        path: r.url,
        component: r.isProtected
          ? () => (
              <ProtectedRoute>
                <PageComponent />
              </ProtectedRoute>
            )
          : () => <PageComponent />,  // ← wrap jadi function, bukan pass langsung
      })
    })
}
