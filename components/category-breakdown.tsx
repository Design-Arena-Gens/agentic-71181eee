'use client';

import { useMemo } from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from "recharts";
import { groupByCategory, type Transaction, type TransactionCategory } from "@/lib/data";

const palette: Record<TransactionCategory, string> = {
  Housing: "#38bdf8",
  Food: "#f472b6",
  Transport: "#22d3ee",
  Entertainment: "#a78bfa",
  Health: "#34d399",
  Utilities: "#fbbf24",
  Savings: "#60a5fa",
  Misc: "#fb7185"
};

type CategoryBreakdownProps = {
  transactions: Transaction[];
};

export function CategoryBreakdown({ transactions }: CategoryBreakdownProps) {
  const data = useMemo(() => {
    const grouped = groupByCategory(transactions);
    return Object.entries(grouped)
      .filter(([category]) => category !== "Savings")
      .map(([category, items]) => ({
        category,
        total: items.reduce((sum, tx) => sum + tx.amount, 0)
      }))
      .sort((a, b) => b.total - a.total);
  }, [transactions]);

  return (
    <div className="glass flex h-full flex-col rounded-3xl p-6 shadow-soft">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Category Breakdown</h2>
          <p className="mt-1 text-sm text-muted">Where your money is flowing this month.</p>
        </div>
        <span className="text-sm font-medium text-accent">
          ${data.reduce((sum, item) => sum + item.total, 0).toLocaleString()}
        </span>
      </div>
      <div className="mt-6 flex-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 24 }}>
            <XAxis
              type="number"
              tick={{ fill: "rgba(148,163,184,0.7)", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(30,64,175,0.15)" }}
              contentStyle={{
                borderRadius: 16,
                border: "1px solid rgba(148,163,184,0.1)",
                background: "#111936",
                color: "#f8fafc"
              }}
              formatter={(value: number) => [`$${value.toLocaleString()}`, "Spent"]}
            />
            <Bar
              dataKey="total"
              radius={[20, 20, 20, 20]}
              barSize={18}
              background={{ fill: "rgba(148,163,184,0.08)", radius: 20 }}
            >
              {data.map((entry) => (
                <Cell key={entry.category} fill={palette[entry.category as TransactionCategory]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 text-sm text-muted">
        {data.map((item) => (
          <div
            key={item.category}
            className="flex items-center justify-between rounded-2xl bg-surface/50 px-3 py-2"
          >
            <div className="flex items-center gap-2">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: palette[item.category as TransactionCategory] }}
              />
              <span>{item.category}</span>
            </div>
            <span className="font-semibold text-white">
              ${item.total.toLocaleString(undefined, { minimumFractionDigits: 0 })}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
