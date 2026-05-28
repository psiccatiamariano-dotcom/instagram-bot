"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { HOOK_TYPES, HOOKS, NICHES, type Hook, type HookType } from "@/lib/mock-data";
import { fmtNum } from "@/lib/utils";
import { ArrowRight, Bookmark, Search } from "lucide-react";
import { useState } from "react";

const HOOK_TYPE_COLORS: Record<HookType, "default" | "blue" | "warning" | "success" | "danger" | "secondary"> = {
  contrast: "default",
  number: "blue",
  "call-out": "warning",
  "myth-bust": "danger",
  story: "success",
  question: "secondary",
  warning: "danger",
};

export default function HookVaultPage() {
  const [query, setQuery] = useState("");
  const [niche, setNiche] = useState("all");
  const [hookType, setHookType] = useState("all");
  const [sort, setSort] = useState("views");

  const filtered = HOOKS.filter((h) => {
    const matchesQuery =
      !query ||
      h.original.toLowerCase().includes(query.toLowerCase()) ||
      h.template.toLowerCase().includes(query.toLowerCase());
    const matchesNiche = niche === "all" || h.niche === niche;
    const matchesType = hookType === "all" || h.hookType === hookType;
    return matchesQuery && matchesNiche && matchesType;
  }).sort((a, b) => {
    if (sort === "views") return b.viewCount - a.viewCount;
    return new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime();
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Hook Vault</h1>
          <p className="text-sm text-foreground/40 mt-0.5">{HOOKS.length} hooks saved</p>
        </div>
        <Badge variant="default">{filtered.length} shown</Badge>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-foreground/30" />
          <Input
            placeholder="Search hooks or templates…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={niche} onValueChange={setNiche}>
          <SelectTrigger className="w-36">
            <SelectValue placeholder="Niche" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All niches</SelectItem>
            {NICHES.map((n) => (
              <SelectItem key={n} value={n}>{n}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={hookType} onValueChange={setHookType}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Hook type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {HOOK_TYPES.map((t) => (
              <SelectItem key={t} value={t}>{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={sort} onValueChange={setSort}>
          <SelectTrigger className="w-36">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="views">Top views</SelectItem>
            <SelectItem value="recent">Most recent</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Hook grid */}
      <div className="grid gap-3">
        {filtered.map((hook) => (
          <HookCard key={hook.id} hook={hook} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-foreground/30 text-sm">
            No hooks match your filters.
          </div>
        )}
      </div>
    </div>
  );
}

function HookCard({ hook }: { hook: Hook }) {
  const [used, setUsed] = useState(false);

  return (
    <Card>
      <CardContent className="pt-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0 space-y-2">
            {/* Original */}
            <p className="font-medium text-foreground leading-snug">
              &ldquo;{hook.original}&rdquo;
            </p>
            {/* Template */}
            <p className="text-sm font-mono text-terra-400 bg-terra-500/5 rounded-md px-3 py-1.5 border border-terra-500/10">
              {hook.template}
            </p>
            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Badge variant={HOOK_TYPE_COLORS[hook.hookType]}>{hook.hookType}</Badge>
              <Badge variant="secondary">{hook.niche}</Badge>
              <span className="text-xs text-foreground/40">{hook.creator}</span>
              <span className="text-xs text-foreground/40">·</span>
              <span className="text-xs text-foreground/40">{fmtNum(hook.viewCount)} views</span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2 shrink-0">
            <Button
              size="sm"
              variant={used ? "muted" : "default"}
              onClick={() => setUsed(true)}
              className="whitespace-nowrap"
            >
              {used ? "In /script" : "Use this"}
              {!used && <ArrowRight className="h-3.5 w-3.5" />}
            </Button>
            <Button size="sm" variant="outline">
              <Bookmark className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
