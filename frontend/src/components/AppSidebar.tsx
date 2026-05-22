import { Link, useLocation } from "@tanstack/react-router";
import {
  Sidebar,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { cn } from "@/lib/utils";
import { Home, Building, Settings, BedDouble } from "lucide-react";

const navItems = [
  { label: "Beranda", path: "/", icon: Home },
] as const;

export function AppSidebar() {
  const location = useLocation();

  const isRawatInapActive =
    location.pathname === "/kategori-ruangan" ||
    location.pathname === "/kelas-ruangan";

  return (
    <Sidebar>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu className="gap-2 py-15">
            {navItems.map((item) => (
              <SidebarMenuItem key={item.path}>
                <CustomSidebarButton
                  className={
                    location.pathname === item.path ? "bg-gray-200" : undefined
                  }
                >
                  {location.pathname === item.path && (
                    <div className="absolute h-full w-1 bg-sky-500 left-0 top-0" />
                  )}
                  <Link
                    to={item.path}
                    className="flex items-center gap-2 flex-col h-20 w-25 justify-center p-2"
                  >
                    <item.icon className="w-full h-full size-6!" />
                    {item.label}
                  </Link>
                </CustomSidebarButton>
              </SidebarMenuItem>
            ))}

            <SidebarMenuItem>
              <Popover>
                <PopoverTrigger>
                  <CustomSidebarButton
                    className={isRawatInapActive ? "bg-gray-200" : undefined}
                  >
                    {isRawatInapActive && (
                      <div className="absolute h-full w-1 bg-sky-500 left-0 top-0" />
                    )}
                    <div className="flex items-center gap-2 flex-col h-20 w-25 justify-center p-2">
                      <Building className="w-full h-full size-6!" />
                      Rawat Inap
                    </div>
                  </CustomSidebarButton>
                </PopoverTrigger>
                <PopoverContent side="right" align="start" className="w-56 p-1">
                  <Link
                    to="/kategori-ruangan"
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted",
                      location.pathname === "/kategori-ruangan" && "bg-muted font-medium",
                    )}
                  >
                    <BedDouble className="size-4" />
                    Pengaturan Ruangan
                  </Link>
                  <Link
                    to="/kelas-ruangan"
                    className={cn(
                      "flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted",
                      location.pathname === "/kelas-ruangan" && "bg-muted font-medium",
                    )}
                  >
                    <Settings className="size-4" />
                    Pengaturan Kelas
                  </Link>
                </PopoverContent>
              </Popover>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </Sidebar>
  );
}

const CustomSidebarButton = ({
  children,
  className,
  ...props
}: React.ComponentPropsWithoutRef<"button">) => {
  return (
    <SidebarMenuButton
      className={cn(
        "text-sky-500 h-full w-full rounded-none relative border-sky-500 border-2",
        className,
      )}
      {...props}
    >
      {children}
    </SidebarMenuButton>
  );
};

// helper to use cn from sidebar module
