"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CALENDAR_POSTS } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
  endOfWeek,
} from "date-fns";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useState } from "react";

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3 w-3 fill-current">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.12a8.16 8.16 0 004.77 1.52V7.2a4.85 4.85 0 01-1-.51z" />
    </svg>
  );
}

export default function ContentCalendarPage() {
  const [current, setCurrent] = useState(new Date());
  const [selected, setSelected] = useState<(typeof CALENDAR_POSTS)[0] | null>(null);

  const monthStart = startOfMonth(current);
  const monthEnd = endOfMonth(current);
  const calStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: calStart, end: calEnd });

  const postsOnDay = (day: Date) =>
    CALENDAR_POSTS.filter((p) => isSameDay(new Date(p.scheduledAt), day));

  return (
    <div className="p-6 space-y-6 h-full">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Content Calendar</h1>
          <p className="text-sm text-foreground/40 mt-0.5">All scheduled posts at a glance</p>
        </div>
        <div className="flex items-center gap-3">
          <Button size="icon" variant="outline" onClick={() => setCurrent((d) => addMonths(d, -1))}>
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-semibold w-32 text-center">
            {format(current, "MMMM yyyy")}
          </span>
          <Button size="icon" variant="outline" onClick={() => setCurrent((d) => addMonths(d, 1))}>
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100vh-200px)]">
        {/* Calendar grid */}
        <div className="flex-1 min-w-0">
          {/* Day headers */}
          <div className="grid grid-cols-7 mb-1">
            {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => (
              <div
                key={d}
                className="text-center text-xs font-medium text-foreground/30 py-2"
              >
                {d}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-px bg-surface-border rounded-xl overflow-hidden">
            {days.map((day) => {
              const dayPosts = postsOnDay(day);
              const isThisMonth = isSameMonth(day, current);
              const isToday = isSameDay(day, new Date());
              return (
                <div
                  key={day.toISOString()}
                  className={cn(
                    "bg-surface-muted min-h-[90px] p-2 transition-colors",
                    !isThisMonth && "opacity-30",
                    isToday && "bg-terra-500/5",
                    "hover:bg-surface-raised cursor-default"
                  )}
                >
                  <p
                    className={cn(
                      "text-xs font-medium mb-1.5",
                      isToday
                        ? "text-terra-400"
                        : "text-foreground/40"
                    )}
                  >
                    {format(day, "d")}
                  </p>
                  <div className="space-y-0.5">
                    {dayPosts.map((post) => (
                      <button
                        key={post.id}
                        onClick={() => setSelected(selected?.id === post.id ? null : post)}
                        className={cn(
                          "w-full text-left rounded px-1.5 py-1 text-xs leading-tight transition-colors",
                          post.status === "posted"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-terra-500/10 text-terra-400 hover:bg-terra-500/20"
                        )}
                      >
                        <div className="flex items-center gap-1 mb-0.5">
                          {post.platform.includes("instagram") && (
                            <Camera className="h-2.5 w-2.5 shrink-0" />
                          )}
                          {post.platform.includes("tiktok") && (
                            <TikTokIcon />
                          )}
                          <span className="text-[10px] opacity-60">
                            {format(new Date(post.scheduledAt), "h:mma")}
                          </span>
                        </div>
                        <span className="line-clamp-2 font-medium">{post.hook}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Side panel */}
        {selected && (
          <div className="w-72 shrink-0">
            <Card className="h-full overflow-y-auto">
              <CardContent className="pt-4 space-y-4">
                {/* Close */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1 flex-1 min-w-0">
                    <p className="text-xs text-foreground/40 uppercase tracking-wide font-medium">
                      {format(new Date(selected.scheduledAt), "EEE, MMM d · h:mma")}
                    </p>
                    <p className="font-semibold leading-snug">{selected.hook}</p>
                  </div>
                  <Button size="icon" variant="ghost" className="shrink-0 -mr-1" onClick={() => setSelected(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>

                {/* Platform badges */}
                <div className="flex gap-1.5">
                  {selected.platform.map((p) => (
                    <Badge key={p} variant="secondary" className="flex items-center gap-1">
                      {p === "instagram" ? <Camera className="h-3 w-3" /> : <TikTokIcon />}
                      {p === "instagram" ? "IG" : "TikTok"}
                    </Badge>
                  ))}
                  <Badge
                    variant={
                      selected.status === "posted"
                        ? "success"
                        : selected.status === "failed"
                        ? "danger"
                        : "secondary"
                    }
                  >
                    {selected.status}
                  </Badge>
                </div>

                {/* Script */}
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-foreground/40 uppercase tracking-wide">Script</p>
                  <pre className="text-sm text-foreground/70 whitespace-pre-wrap font-mono bg-surface-muted rounded-lg px-3 py-2.5 text-xs leading-relaxed">
                    {selected.script}
                  </pre>
                </div>

                {/* Caption */}
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-foreground/40 uppercase tracking-wide">Caption</p>
                  <p className="text-sm text-foreground/70 leading-relaxed whitespace-pre-wrap bg-surface-muted rounded-lg px-3 py-2.5">
                    {selected.caption}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}
