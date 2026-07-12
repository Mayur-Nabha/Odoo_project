"use client";

import * as React from "react";
import { Bell, Search, Sparkles } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

function NotificationItem({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="text-sm font-medium text-foreground">{title}</div>
      <div className="text-xs text-muted-foreground">{description}</div>
    </div>
  );
}

export function Navbar({
  onSearchSubmit,
}: {
  onSearchSubmit?: (query: string) => void;
}) {
  const [query, setQuery] = React.useState("");

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-xl supports-[backdrop-filter]:bg-zinc-950/70">
      <div className="flex h-16 items-center gap-3 px-4 md:px-6">
        <div className="flex flex-1 items-center gap-3">
          <Link
            href="/"
            className={cn(
              "hidden items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 transition hover:bg-zinc-800 md:flex"
            )}
          >
            <Sparkles className="size-4 text-indigo-400" />
            <span className="font-semibold">TransitOps</span>
          </Link>

          <div className="relative hidden w-full max-w-[520px] md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onSearchSubmit?.(query);
              }}
              placeholder="Search vehicles, drivers, trips..."
              className="h-10 border-zinc-800 bg-zinc-900 pl-9 text-zinc-100 placeholder:text-zinc-500"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="md:hidden w-full">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-zinc-500" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onSearchSubmit?.(query);
                }}
                placeholder="Search..."
                className="h-10 border-zinc-800 bg-zinc-900 pl-9 text-zinc-100 placeholder:text-zinc-500"
              />
            </div>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-xl text-zinc-400 hover:bg-zinc-800 hover:text-white"
              >
                <Bell className="size-4" />
                <span className="absolute right-2 top-2 size-1.5 rounded-full bg-indigo-500" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-80 border-zinc-800 bg-zinc-900 text-white">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuItem className="py-3">
                <NotificationItem
                  title="Trip Assigned"
                  description="Vehicle KA-01-AB-1234 assigned to Route A12."
                />
              </DropdownMenuItem>

              <DropdownMenuItem className="py-3">
                <NotificationItem
                  title="Maintenance Due"
                  description="Bus KA-09-XY-4567 requires servicing tomorrow."
                />
              </DropdownMenuItem>

              <DropdownMenuItem className="py-3">
                <NotificationItem
                  title="Driver License Expiring"
                  description="2 drivers require renewal within 7 days."
                />
              </DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem className="justify-center">
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="ghost" className="rounded-xl p-0">
                <Avatar className="size-9">
                  <AvatarFallback className="bg-indigo-600 text-white font-semibold">
                    FM
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-56 border-zinc-800 bg-zinc-900 text-white">
              <DropdownMenuLabel>Fleet Manager</DropdownMenuLabel>

              <DropdownMenuSeparator />

              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>

              <DropdownMenuSeparator />

              <DropdownMenuItem className="text-red-400">
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}