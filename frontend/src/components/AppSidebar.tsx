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
  return children.some((child) => child.url && currentPath === child.url);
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
                const parentActive = isChildActive(
                  item.children,
                  location.pathname,
                );

                return (
                  <SidebarMenuItem key={item.name}>
                    <Popover>
                      <PopoverTrigger
                        className={`text-sky-500 h-full w-full px-0 py-2 rounded-none relative flex flex-col justify-center ${cn(parentActive ? "bg-gray-200" : undefined)}`}
                      >
                        {parentActive && (
                          <div className="absolute h-full w-1 bg-sky-500 left-0 top-0" />
                        )}
                        <div className="flex items-center gap-2 flex-col w-full justify-center p-2">
                          {item.icon && (
                            <item.icon className="w-full h-full size-6!" />
                          )}
                          {item.name}
                        </div>
                      </PopoverTrigger>
                      <PopoverContent
                        side="right"
                        align="start"
                        className="w-56 p-1"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.url}
                            to={child.url!}
                            className={cn(
                              "flex items-center gap-2 rounded-md px-3 py-2 text-sm hover:bg-muted",
                              location.pathname === child.url &&
                                "bg-muted font-medium text-sky-500",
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
                      location.pathname === item.url ? "bg-gray-200" : undefined
                    }
                  >
                    {location.pathname === item.url && (
                      <div className="absolute h-full w-1 bg-sky-500 left-0 top-0" />
                    )}
                    <Link
                      to={item.url!}
                      className="flex items-center gap-2 flex-col justify-center p-2 w-full"
                    >
                      {item.icon && (
                        <item.icon className="w-full h-full size-6!" />
                      )}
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
        "text-sky-500 h-full w-full rounded-none relative px-0! py-2! flex flex-col justify-center",
        className,
      )}
      {...props}
    >
      <div>{children}</div>
    </SidebarMenuButton>
  );
};
