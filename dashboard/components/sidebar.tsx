"use client";

import { cn } from "@/lib/utils";
import {
  BarChart2,
  BookMarked,
  Calendar,
  Clock,
  Telescope,
  TrendingUp,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/hook-vault", label: "Hook Vault", icon: BookMarked },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/competitor-tracker", label: "Competitor Tracker", icon: Telescope },
  { href: "/scheduler", label: "Scheduler", icon: Clock },
  { href: "/content-calendar", label: "Content Calendar", icon: Calendar },
  { href: "/trending", label: "What's Trending", icon: TrendingUp },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-56 flex-col border-r border-surface-border bg-surface-muted shrink-0">
      {/* Profile */}
      <div className="flex items-center gap-3 border-b border-surface-border px-4 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-terra-500 text-white text-xs font-bold shrink-0">
          M
        </div>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground truncate">@tenfoldmarc</p>
          <p className="text-xs text-foreground/40 truncate">Creator Dashboard</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-3 space-y-0.5">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-terra-500/10 text-terra-400"
                  : "text-foreground/50 hover:bg-surface-raised hover:text-foreground"
              )}
            >
              <Icon
                className={cn(
                  "h-4 w-4 shrink-0",
                  active ? "text-terra-500" : "text-foreground/40"
                )}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-surface-border px-4 py-3">
        <p className="text-xs text-foreground/25">v0.1.0 · tenfoldmarc</p>
      </div>
    </aside>
  );
}
