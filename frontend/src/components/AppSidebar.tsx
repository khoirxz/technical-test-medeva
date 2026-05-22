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
import { routeConfig } from "@/routes/routeConfig";
import type { RouteConfig } from "@/routes/routeConfig";

function isChildActive(children: RouteConfig[], currentPath: string) {
  return children.some(
    (child) => child.url && currentPath === child.url,
  );
}

export function AppSidebar() {
  const location = useLocation();

  return (
    <Sidebar>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu className="gap-2 py-15">
            {routeConfig.map((item) => {
              if (item.children) {
                const parentActive = isChildActive(item.children, location.pathname);

                return (
                  <SidebarMenuItem key={item.name}>
                    <Popover>
                      <PopoverTrigger>
                        <CustomSidebarButton
                          className={parentActive ? "bg-gray-200" : undefined}
                        >
                          {parentActive && (
                            <div className="absolute h-full w-1 bg-sky-500 left-0 top-0" />
                          )}
                          <div className="flex items-center gap-2 flex-col h-20 w-25 justify-center p-2">
                            {item.icon && (
                              <item.icon className="w-full h-full size-6!" />
                            )}
                            {item.name}
                          </div>
                        </CustomSidebarButton>
                      </PopoverTrigger>
                      <PopoverContent side="right" align="start" className="w-56 p-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.url}
                            to={child.url!}
                            className={cn(
                              "flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted",
                              location.pathname === child.url &&
                                "bg-muted font-medium",
                            )}
                          >
                            {child.icon && <child.icon className="size-4" />}
                            {child.name}
                          </Link>
                        ))}
                      </PopoverContent>
                    </Popover>
                  </SidebarMenuItem>
                );
              }

              return (
                <SidebarMenuItem key={item.url}>
                  <CustomSidebarButton
                    className={
                      location.pathname === item.url
                        ? "bg-gray-200"
                        : undefined
                    }
                  >
                    {location.pathname === item.url && (
                      <div className="absolute h-full w-1 bg-sky-500 left-0 top-0" />
                    )}
                    <Link
                      to={item.url!}
                      className="flex items-center gap-2 flex-col h-20 w-25 justify-center p-2"
                    >
                      {item.icon && <item.icon className="w-full h-full size-6!" />}
                      {item.name}
                    </Link>
                  </CustomSidebarButton>
                </SidebarMenuItem>
              );
            })}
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
