"use client";

import { Sparkline } from "@/components/sparkline";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ANALYTICS_METRICS, HEATER_REELS } from "@/lib/mock-data";
import { fmtNum } from "@/lib/utils";
import { Flame, TrendingDown, TrendingUp } from "lucide-react";
import { useState } from "react";

type Period = 7 | 30 | 90;

export default function AnalyticsPage() {
  const [period, setPeriod] = useState<Period>(30);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Analytics</h1>
          <p className="text-sm text-foreground/40 mt-0.5">Instagram performance overview</p>
        </div>
        <div className="flex gap-1 rounded-lg border border-surface-border bg-surface-muted p-1">
          {([7, 30, 90] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                period === p
                  ? "bg-terra-500 text-white"
                  : "text-foreground/50 hover:text-foreground"
              }`}
            >
              {p}d
            </button>
          ))}
        </div>
      </div>

      {/* Metrics grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {ANALYTICS_METRICS.map((metric) => {
          const sliced = metric.series.slice(-period);
          const isUp = metric.change >= 0;
          return (
            <Card key={metric.label}>
              <CardHeader>
                <CardTitle>{metric.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{fmtNum(metric.value)}</p>
                <div className="flex items-center gap-1 mt-0.5">
                  {isUp ? (
                    <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <TrendingDown className="h-3.5 w-3.5 text-red-400" />
                  )}
                  <span
                    className={`text-xs font-medium ${
                      isUp ? "text-emerald-400" : "text-red-400"
                    }`}
                  >
                    {isUp ? "+" : ""}
                    {metric.change}%
                  </span>
                  <span className="text-xs text-foreground/30">vs last period</span>
                </div>
                <div className="mt-4">
                  <Sparkline data={sliced} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Heaters */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Flame className="h-4 w-4 text-terra-500" />
          <h2 className="font-semibold">Heaters this period</h2>
          <Badge variant="default">2× median+</Badge>
        </div>

        <div className="space-y-2">
          {HEATER_REELS.map((reel, i) => (
            <Card key={reel.id}>
              <CardContent className="pt-4 pb-4">
                <div className="flex items-start gap-4">
                  {/* Rank */}
                  <span className="text-2xl font-bold text-foreground/20 w-8 shrink-0 text-center">
                    {i + 1}
                  </span>
                  {/* Info */}
                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="font-medium leading-snug">{reel.hook}</p>
                    <p className="text-sm text-foreground/40">{reel.note}</p>
                  </div>
                  {/* Stats */}
                  <div className="text-right shrink-0">
                    <p className="font-bold text-terra-400">{fmtNum(reel.viewCount)}</p>
                    <Badge variant="warning" className="mt-1">
                      {reel.medianMultiple}× median
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
