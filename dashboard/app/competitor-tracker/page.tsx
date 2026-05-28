"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { COMPETITOR_REELS, type Reel } from "@/lib/mock-data";
import { fmtNum } from "@/lib/utils";
import { BookmarkPlus, ChevronDown, ChevronRight, Eye, Search, Users } from "lucide-react";
import { useState } from "react";

const ALL_CREATORS = Array.from(new Set(COMPETITOR_REELS.map((r) => r.handle)));

export default function CompetitorTrackerPage() {
  const [query, setQuery] = useState("");
  const [creator, setCreator] = useState("all");
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = COMPETITOR_REELS.filter((r) => {
    const matchesCreator = creator === "all" || r.handle === creator;
    const matchesQuery =
      !query ||
      r.hook.toLowerCase().includes(query.toLowerCase()) ||
      r.handle.toLowerCase().includes(query.toLowerCase());
    return matchesCreator && matchesQuery;
  });

  const saveToVault = (id: string) => setSaved((prev) => new Set(Array.from(prev).concat(id)));

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Competitor Tracker</h1>
          <p className="text-sm text-foreground/40 mt-0.5">
            Top reels from 8 tracked creators · Updated every Sunday 6am
          </p>
        </div>
        <Badge variant="secondary">{filtered.length} reels</Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/30" />
          <Input
            placeholder="Search reels or creators…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={creator} onValueChange={setCreator}>
          <SelectTrigger className="w-44">
            <SelectValue placeholder="All creators" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All creators</SelectItem>
            {ALL_CREATORS.map((c) => (
              <SelectItem key={c} value={c}>{c}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Reel list */}
      <div className="space-y-2">
        {filtered.map((reel, i) => (
          <ReelRow
            key={reel.id}
            reel={reel}
            rank={i + 1}
            isSaved={saved.has(reel.id)}
            onSave={() => saveToVault(reel.id)}
            expanded={expanded === reel.id}
            onToggle={() => setExpanded(expanded === reel.id ? null : reel.id)}
          />
        ))}
      </div>
    </div>
  );
}

function ReelRow({
  reel,
  rank,
  isSaved,
  onSave,
  expanded,
  onToggle,
}: {
  reel: Reel;
  rank: number;
  isSaved: boolean;
  onSave: () => void;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <Card>
      <CardContent className="pt-4 pb-4">
        {/* Main row */}
        <div className="flex items-start gap-3">
          <span className="text-lg font-bold text-foreground/20 w-7 shrink-0 text-right pt-0.5">
            {rank}
          </span>

          {/* Creator avatar placeholder */}
          <div className="h-9 w-9 rounded-full bg-surface-border flex items-center justify-center text-sm font-bold text-foreground/50 shrink-0">
            {reel.handle[1].toUpperCase()}
          </div>

          <div className="flex-1 min-w-0 space-y-1">
            <p className="font-medium leading-snug">&ldquo;{reel.hook}&rdquo;</p>
            <div className="flex flex-wrap items-center gap-3 text-xs text-foreground/40">
              <span className="font-medium text-foreground/60">{reel.handle}</span>
              <span className="flex items-center gap-1">
                <Users className="h-3 w-3" />
                {fmtNum(reel.followers)}
              </span>
              <span className="flex items-center gap-1">
                <Eye className="h-3 w-3" />
                {fmtNum(reel.viewCount)} views
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant={isSaved ? "muted" : "outline"}
              onClick={onSave}
              className="whitespace-nowrap"
            >
              <BookmarkPlus className="h-3.5 w-3.5" />
              {isSaved ? "Saved" : "Save to vault"}
            </Button>
            <Button size="sm" variant="ghost" onClick={onToggle}>
              {expanded ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {/* Expanded: transcript + on-screen text */}
        {expanded && (
          <div className="mt-4 ml-10 space-y-3 pt-4 border-t border-surface-border">
            <div>
              <p className="text-xs font-semibold text-foreground/40 uppercase tracking-wide mb-1">
                On-screen text
              </p>
              <p className="text-sm text-foreground/70 font-mono bg-surface-muted rounded-md px-3 py-2">
                {reel.onScreenText}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-foreground/40 uppercase tracking-wide mb-1">
                Transcript
              </p>
              <p className="text-sm text-foreground/60 leading-relaxed">{reel.transcript}</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
