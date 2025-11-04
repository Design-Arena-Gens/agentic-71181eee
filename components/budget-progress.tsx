import type { Transaction } from "@/lib/data";

const budgets: Record<string, number> = {
  Housing: 1650,
  Food: 450,
  Transport: 180,
  Entertainment: 220,
  Utilities: 150,
  Health: 120,
  Misc: 250
};

type BudgetProgressProps = {
  transactions: Transaction[];
};

const budgetOrder = Object.keys(budgets);

export function BudgetProgress({ transactions }: BudgetProgressProps) {
  const totals = budgetOrder.map((category) => {
    const spent = transactions
      .filter((tx) => tx.category === category)
      .reduce((sum, tx) => sum + tx.amount, 0);
    return {
      category,
      spent,
      budget: budgets[category]
    };
  });

  return (
    <div className="glass h-full rounded-3xl p-6 shadow-soft">
      <h2 className="text-lg font-semibold text-white">Budget Tracker</h2>
      <p className="mt-1 text-sm text-muted">Monitor category burn-rate vs your monthly plan.</p>
      <div className="mt-6 space-y-4">
        {totals.map(({ category, spent, budget }) => {
          const progress = Math.min((spent / budget) * 100, 110);
          const status =
            progress > 100 ? "text-rose-300" : progress > 75 ? "text-amber-300" : "text-emerald-300";
          return (
            <div key={category} className="rounded-2xl bg-surface/40 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">{category}</span>
                <span className={`font-semibold ${status}`}>
                  ${spent.toLocaleString(undefined, { minimumFractionDigits: 0 })} / $
                  {budget.toLocaleString()}
                </span>
              </div>
              <div className="mt-2 h-2 rounded-full bg-surface/70">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-accent to-accentMuted transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
