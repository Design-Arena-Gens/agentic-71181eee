import { format } from "date-fns";
import type { Transaction } from "@/lib/data";

type ExpenseListProps = {
  transactions: Transaction[];
};

const statusClasses: Record<Transaction["status"], string> = {
  Cleared: "bg-emerald-500/10 text-emerald-300",
  Pending: "bg-amber-500/10 text-amber-300"
};

export function ExpenseList({ transactions }: ExpenseListProps) {
  return (
    <div className="glass rounded-3xl p-6 shadow-soft">
      <div className="flex items-baseline justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white">Recent Activity</h2>
          <p className="mt-1 text-sm text-muted">Track incoming and outgoing transactions.</p>
        </div>
        <span className="chip">May 2024</span>
      </div>
      <div className="mt-6 space-y-4">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between gap-4 rounded-2xl bg-surface/40 px-4 py-3 transition hover:bg-surface/70"
          >
            <div className="flex flex-1 items-center gap-4">
              <div className="h-10 w-10 rounded-2xl bg-accent/10 text-center text-lg leading-10 text-accent">
                {tx.category.charAt(0)}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{tx.description}</p>
                <p className="text-xs uppercase tracking-wide text-muted">
                  {format(new Date(tx.date), "MMM d")} · {tx.paymentMethod}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted">{tx.category}</span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${statusClasses[tx.status]}`}
              >
                {tx.status}
              </span>
              <span className="text-right text-base font-semibold text-white">
                {tx.category === "Savings" ? "-" : ""}
                ${tx.amount.toLocaleString("en-US", { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
