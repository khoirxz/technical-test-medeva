import { Link, useLocation } from "@tanstack/react-router";
import {
  Sidebar,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";

import { cn } from "@/lib/utils";
import { Home, Building } from "lucide-react";

const navItems = [
  { label: "Beranda", path: "/", icon: Home },
  { label: "Rawat Inap", path: "/rawat-inap", icon: Building },
] as const;

export function AppSidebar() {
  const location = useLocation();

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
