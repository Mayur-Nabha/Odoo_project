"use client";

import * as React from "react";
import { motion } from "framer-motion";

import { Sidebar } from "@/components/layout/sidebar";
import { Navbar } from "@/components/layout/navbar";
import { cn } from "@/lib/utils";

interface AppLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function AppLayout({
  children,
  className,
}: AppLayoutProps) {
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Background Effects */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(79,70,229,0.18),transparent_45%)]" />
        <div className="absolute left-0 bottom-0 h-96 w-96 rounded-full bg-indigo-600/10 blur-3xl" />
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar
          collapsed={collapsed}
          onToggleCollapsed={() => setCollapsed((prev) => !prev)}
        />

        {/* Main Section */}
        <div className="flex min-w-0 flex-1 flex-col">
          <Navbar />

          <main
            className={cn(
              "flex-1 overflow-y-auto px-4 py-6 md:px-6 lg:px-8",
              className
            )}
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                ease: "easeInOut",
              }}
              className="mx-auto w-full max-w-7xl"
            >
              {children}
            </motion.div>
          </main>
        </div>
      </div>
    </div>
  );
}