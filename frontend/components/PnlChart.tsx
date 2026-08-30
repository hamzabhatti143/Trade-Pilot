"use client";

import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Position } from "@/lib/types";
import { num, usd } from "@/lib/format";
import { EmptyState } from "./ui";

// We don't have a portfolio-history endpoint yet, so instead of a synthetic
// equity-over-time line we chart real per-position unrealized P&L when
// positions exist. (Swap to a line chart once /account/portfolio is exposed.)
export function PnlChart({ positions }: { positions: Position[] }) {
  const data = positions
    .map((p) => ({
      symbol: String(p.symbol ?? "?"),
      pnl: num(p.unrealized_pl) ?? 0,
    }))
    .filter((d) => d.symbol !== "?");

  if (data.length === 0) {
    return (
      <EmptyState>
        No per-position P&L to chart yet. (Equity-over-time needs a portfolio
        history endpoint.)
      </EmptyState>
    );
  }

  return (
    <div>
      <div className="mb-1 text-xs font-medium text-slate-400">
        Unrealized P&L by position
      </div>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 6, right: 6, bottom: 0, left: -10 }}>
            <XAxis
              dataKey="symbol"
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              axisLine={{ stroke: "#1e293b" }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#94a3b8", fontSize: 11 }}
              axisLine={{ stroke: "#1e293b" }}
              tickLine={false}
              width={54}
            />
            <Tooltip
              cursor={{ fill: "#1e293b55" }}
              contentStyle={{
                background: "#0f172a",
                border: "1px solid #1e293b",
                borderRadius: 8,
                color: "#e2e8f0",
              }}
              formatter={(v) => [usd(Number(v)), "P&L"]}
            />
            <Bar dataKey="pnl" radius={[4, 4, 0, 0]}>
              {data.map((d, i) => (
                <Cell key={i} fill={d.pnl >= 0 ? "#34d399" : "#fb7185"} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
