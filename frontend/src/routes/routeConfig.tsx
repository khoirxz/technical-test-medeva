// src/routes/routeConfig.tsx
import { type ComponentType } from "react";
import { HomePage } from "@/pages/HomePage";
import { RoomsPage } from "@/pages/RoomsPage";
import { KelasRuanganPage } from "@/pages/KelasRuanganPage";
import { Home, Building, FilePen, type LucideIcon } from "lucide-react";

export type RouteConfig = {
  name: string;
  url?: string;
  icon?: LucideIcon; // ikon dari lucide-react untuk sidebar
  component?: ComponentType; // halaman untuk route
  isProtected?: boolean; // false jika tidak butuh auth
  children?: RouteConfig[];
};

export const routeConfig: RouteConfig[] = [
  {
    name: "Home",
    url: "/",
    icon: Home,
    component: HomePage,
    isProtected: true,
  },
  {
    name: "Rawat Inap",
    icon: Building,
    children: [
      {
        name: "Kategori Ruangan",
        url: "/kategori-ruangan",
        icon: FilePen,
        component: RoomsPage,
        isProtected: true,
      },
      {
        name: "Kelas Ruangan",
        url: "/kelas-ruangan",
        icon: FilePen,
        component: KelasRuanganPage,
        isProtected: true,
      },
    ],
  },
];
