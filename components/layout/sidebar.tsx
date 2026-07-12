"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Truck,
  Users,
  Route,
  Wrench,
  Fuel,
  BarChart3,
  Settings,
  Menu,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/vehicles", label: "Vehicles", icon: Truck },
  { href: "/drivers", label: "Drivers", icon: Users },
  { href: "/trips", label: "Trips", icon: Route },
  { href: "/maintenance", label: "Maintenance", icon: Wrench },
  { href: "/expenses", label: "Fuel & Expenses", icon: Fuel },
  { href: "/reports", label: "Reports", icon: BarChart3 },
  { href: "/settings", label: "Settings", icon: Settings },
];

function Brand({ collapsed }: { collapsed: boolean }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 px-4 py-5",
        collapsed && "justify-center"
      )}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">
        TO
      </div>

      {!collapsed && (
        <div>
          <h2 className="font-bold text-white">TransitOps</h2>
          <p className="text-xs text-zinc-400">Smart Transport Platform</p>
        </div>
      )}
    </div>
  );
}

function SidebarContent({
  collapsed,
  pathname,
}: {
  collapsed: boolean;
  pathname: string;
}) {
  return (
    <>
      <Brand collapsed={collapsed} />

      <Separator className="bg-zinc-800" />

      <ScrollArea className="flex-1">
        <nav className="space-y-2 p-3">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-3 text-sm transition-all",
                  active
                    ? "bg-indigo-600 text-white"
                    : "text-zinc-400 hover:bg-zinc-800 hover:text-white"
                )}
              >
                <Icon size={18} />

                {!collapsed && (
                  <span className="font-medium">{item.label}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </ScrollArea>

      {!collapsed && (
        <>
          <Separator className="bg-zinc-800" />

          <div className="p-4">
            <div className="rounded-xl bg-zinc-900 p-4">
              <p className="text-xs text-zinc-400">Fleet Status</p>

              <h3 className="mt-2 text-xl font-bold text-emerald-400">
                92%
              </h3>

              <p className="text-xs text-zinc-500">
                Assets Operational
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export function Sidebar({
  collapsed,
  onToggleCollapsed,
}: {
  collapsed: boolean;
  onToggleCollapsed: () => void;
}) {
  const pathname = usePathname();

  return (
    <>
      {/* Desktop */}
      <aside
        className={cn(
          "hidden h-screen border-r border-zinc-800 bg-zinc-950 md:flex md:flex-col",
          collapsed ? "w-20" : "w-72"
        )}
      >
        <div className="flex justify-center py-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapsed}
          >
            <Menu size={18} />
          </Button>
        </div>

        <SidebarContent
          collapsed={collapsed}
          pathname={pathname ?? "/"}
        />
      </aside>

      {/* Mobile */}
      <div className="p-2 md:hidden">
        <Sheet>
          <SheetTrigger
  render={
    <Button
      variant="ghost"
      size="icon"
    />
  }
>
  <Menu size={20} />
</SheetTrigger>

          <SheetContent
            side="left"
            className="w-72 bg-zinc-950 border-zinc-800 p-0"
          >
            <SidebarContent
              collapsed={false}
              pathname={pathname ?? "/"}
            />
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}