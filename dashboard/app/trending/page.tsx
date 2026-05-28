"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TREND_ITEMS, TREND_SOURCES, type TrendItem } from "@/lib/mock-data";
import { ArrowRight, ExternalLink, Flame, MessageSquare, Search } from "lucide-react";
import { useState } from "react";

const TAG_STYLE: Record<TrendItem["tag"], { variant: "default" | "secondary" | "warning" | "danger" | "success" | "blue"; label: string }> = {
  "hook potential": { variant: "default", label: "Hook potential" },
  explainer: { variant: "blue", label: "Explainer" },
  skip: { variant: "secondary", label: "Skip" },
};

export default function TrendingPage() {
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [tag, setTag] = useState("all");
  const [slackSent, setSlackSent] = useState(false);

  const hookWorthyItems = TREND_ITEMS.filter((t) => t.tag === "hook potential").slice(0, 5);

  const filtered = TREND_ITEMS.filter((item) => {
    const matchesQuery =
      !query ||
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.summary.toLowerCase().includes(query.toLowerCase());
    const matchesSource = source === "all" || item.source === source;
    const matchesTag = tag === "all" || item.tag === tag;
    return matchesQuery && matchesSource && matchesTag;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">What&apos;s Trending</h1>
          <p className="text-sm text-foreground/40 mt-0.5">
            AI news from {TREND_SOURCES.length} sources · Updated daily · 7am Slack digest
          </p>
        </div>
        <Button
          variant={slackSent ? "muted" : "outline"}
          onClick={() => setSlackSent(true)}
        >
          <MessageSquare className="h-4 w-4" />
          {slackSent ? "Digest sent" : "Send highlights now"}
        </Button>
      </div>

      {/* Top hook-worthy items */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 text-terra-500" />
          <h2 className="font-semibold text-sm">Top hook-worthy items today</h2>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {hookWorthyItems.map((item, i) => (
            <Card
              key={item.id}
              className="border-terra-500/20 bg-terra-500/5 hover:bg-terra-500/10 transition-colors cursor-pointer"
            >
              <CardContent className="pt-4 pb-4">
                <div className="flex items-start gap-2">
                  <span className="text-lg font-bold text-terra-500/40 w-6 shrink-0">
                    {i + 1}
                  </span>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <p className="text-sm font-medium leading-snug">{item.title}</p>
                    <p className="text-xs text-foreground/40">{item.source}</p>
                    <Button size="sm" variant="ghost" className="h-6 px-1 text-terra-400 -ml-1">
                      Use as hook <ArrowRight className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* All sources */}
      <div className="space-y-3">
        <h2 className="font-semibold text-sm text-foreground/60">All sources</h2>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/30" />
            <Input
              placeholder="Search headlines…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Select value={source} onValueChange={setSource}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All sources" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All sources</SelectItem>
              {TREND_SOURCES.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={tag} onValueChange={setTag}>
            <SelectTrigger className="w-44">
              <SelectValue placeholder="All tags" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All tags</SelectItem>
              <SelectItem value="hook potential">Hook potential</SelectItem>
              <SelectItem value="explainer">Explainer</SelectItem>
              <SelectItem value="skip">Skip</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Feed */}
        <div className="space-y-2">
          {filtered.map((item) => (
            <TrendCard key={item.id} item={item} />
          ))}
          {filtered.length === 0 && (
            <div className="text-center py-12 text-foreground/30 text-sm">
              No items match your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function TrendCard({ item }: { item: TrendItem }) {
  const tagStyle = TAG_STYLE[item.tag];
  const ago = () => {
    const diff = Date.now() - new Date(item.publishedAt).getTime();
    const h = Math.floor(diff / 3600_000);
    if (h < 1) return "Just now";
    if (h === 1) return "1h ago";
    return `${h}h ago`;
  };

  return (
    <Card className="hover:bg-surface-raised transition-colors">
      <CardContent className="pt-4 pb-4">
        <div className="flex items-start gap-4">
          <div className="flex-1 min-w-0 space-y-1.5">
            <p className="font-medium leading-snug">{item.title}</p>
            <p className="text-sm text-foreground/50 leading-relaxed">{item.summary}</p>
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <Badge variant={tagStyle.variant}>{tagStyle.label}</Badge>
              <span className="text-xs text-foreground/30">{item.source}</span>
              <span className="text-xs text-foreground/30">·</span>
              <span className="text-xs text-foreground/30">{ago()}</span>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 shrink-0">
            {item.tag === "hook potential" && (
              <Button size="sm" variant="default">
                <ArrowRight className="h-3.5 w-3.5" />
                Use as hook
              </Button>
            )}
            <Button size="sm" variant="outline" asChild>
              <a href={item.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-3.5 w-3.5" />
                Read
              </a>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
