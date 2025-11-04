'use client';

import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import type { Transaction } from "@/lib/data";
import { format } from "date-fns";

type CashFlowTrendProps = {
  transactions: Transaction[];
};

export function CashFlowTrend({ transactions }: CashFlowTrendProps) {
  const data = useMemo(() => {
    const entries = transactions
      .filter((tx) => tx.category !== "Savings")
      .map((tx) => ({
        date: new Date(tx.date),
        amount: tx.amount
      }));

    const totalsByDate = entries.reduce<Map<string, number>>((map, item) => {
      const key = item.date.toISOString().slice(0, 10);
      const current = map.get(key) ?? 0;
      map.set(key, current + item.amount);
      return map;
    }, new Map());

    return [...totalsByDate.entries()]
      .map(([date, total]) => ({
        date,
        label: format(new Date(date), "MMM d"),
        total
      }))
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [transactions]);

  return (
    <div className="glass h-full rounded-3xl p-6 shadow-soft">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Cash Flow Trend</h2>
          <p className="mt-1 text-sm text-muted">Daily spending cadence across the month.</p>
        </div>
        <span className="chip">Excludes transfers to savings</span>
      </div>
      <div className="mt-6 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 16, right: 12, bottom: 0, left: 0 }}>
            <defs>
              <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38bdf8" stopOpacity={0.6} />
                <stop offset="100%" stopColor="#38bdf8" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="6 6" stroke="rgba(148,163,184,0.08)" vertical={false} />
            <XAxis
              dataKey="label"
              tick={{ fill: "rgba(148,163,184,0.7)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "rgba(148,163,184,0.7)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip
              cursor={{ stroke: "rgba(56,189,248,0.25)", strokeWidth: 2 }}
              contentStyle={{
                borderRadius: 16,
                border: "1px solid rgba(148,163,184,0.1)",
                background: "#111936",
                color: "#f8fafc"
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, "Spent"]}
            />
            <Area
              type="monotone"
              dataKey="total"
              stroke="#38bdf8"
              strokeWidth={2.5}
              fill="url(#colorSpend)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
