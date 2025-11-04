import { SummaryCard } from "@/components/summary-card";
import { ExpenseList } from "@/components/expense-list";
import { CategoryBreakdown } from "@/components/category-breakdown";
import { CashFlowTrend } from "@/components/cashflow-trend";
import { BudgetProgress } from "@/components/budget-progress";
import { SavingsProgress } from "@/components/savings-progress";
import { getOverview, transactions } from "@/lib/data";

export default function Page() {
  const overview = getOverview(transactions);
  const pending = transactions.filter((tx) => tx.status === "Pending");
  const cleared = transactions.filter((tx) => tx.status === "Cleared");
  const totalTransfers = transactions
    .filter((tx) => tx.category === "Savings")
    .reduce((sum, tx) => sum + tx.amount, 0);

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-muted">Personal finance</p>
          <h1 className="mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Minimalist Expense Dashboard
          </h1>
        </div>
        <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-surface/50 px-4 py-2 text-sm text-muted">
          <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Synced just now
        </div>
      </header>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          label="Month To Date"
          value={`$${overview.totalSpent.toLocaleString(undefined, {
            minimumFractionDigits: 0
          })}`}
          caption="Total discretionary and recurring expenses captured so far."
          trendLabel="vs Apr"
          trendValue="+4.2%"
        />
        <SummaryCard
          label="Daily Burn"
          value={`$${overview.averageDaily.toFixed(0)}`}
          caption="Average daily outflow excluding transfers to savings."
          trendLabel="Last 7 days"
          trendValue="$312"
        />
        <SummaryCard
          label="Largest Category"
          value={overview.largestCategory}
          caption="The category with the highest spend this month."
          trendLabel="Transfers"
          trendValue={`$${totalTransfers.toLocaleString()}`}
        />
        <SummaryCard
          label="Pending"
          value={`$${pending.reduce((sum, tx) => sum + tx.amount, 0).toFixed(0)}`}
          caption={`${pending.length} transactions awaiting clearance`}
          trendLabel="Cleared"
          trendValue={`${cleared.length}`}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[2fr_1fr]">
        <CashFlowTrend transactions={transactions} />
        <SavingsProgress transactions={transactions} />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr_1fr]">
        <div className="min-h-[420px]">
          <ExpenseList transactions={transactions} />
        </div>
        <div className="grid gap-6">
          <div className="min-h-[320px]">
            <CategoryBreakdown transactions={transactions} />
          </div>
          <div className="min-h-[320px]">
            <BudgetProgress transactions={transactions} />
          </div>
        </div>
      </section>

      <footer className="pb-12 pt-4 text-center text-xs uppercase tracking-[0.35em] text-muted">
        Designed for mindful spending · May 2024
      </footer>
    </main>
  );
}
