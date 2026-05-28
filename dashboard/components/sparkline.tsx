"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip } from "recharts";

interface SparklineProps {
  data: { date: string; value: number }[];
  color?: string;
  height?: number;
}

export function Sparkline({ data, color = "#C84B31", height = 48 }: SparklineProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data} margin={{ top: 4, right: 4, bottom: 4, left: 4 }}>
        <Tooltip
          contentStyle={{
            background: "#1A1A1A",
            border: "1px solid #2E2E2E",
            borderRadius: "8px",
            fontSize: "12px",
            color: "#F2F0ED",
          }}
          labelStyle={{ color: "#8C8C8C", marginBottom: 2 }}
          formatter={(v) => {
            const n = typeof v === "number" ? v : 0;
            const label = n >= 1_000_000
              ? `${(n / 1_000_000).toFixed(1)}M`
              : n >= 1_000
              ? `${(n / 1_000).toFixed(1)}K`
              : String(n);
            return [label, ""];
          }}
          separator=""
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={color}
          strokeWidth={1.5}
          dot={false}
          activeDot={{ r: 3, fill: color }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
