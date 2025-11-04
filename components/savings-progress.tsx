import { getOverview, type Transaction } from "@/lib/data";

type SavingsProgressProps = {
  transactions: Transaction[];
};

export function SavingsProgress({ transactions }: SavingsProgressProps) {
  const overview = getOverview(transactions);
  const progress = Math.min(overview.savingsRate, 60);

  return (
    <div className="glass rounded-3xl p-6 shadow-soft">
      <h2 className="text-lg font-semibold text-white">Savings Discipline</h2>
      <p className="mt-1 text-sm text-muted">
        Saved {overview.savingsRate.toFixed(1)}% of cash flow this month.
      </p>
      <div className="mt-6">
        <div className="relative">
          <div className="h-3 w-full rounded-full bg-surface/50">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accentMuted transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="absolute -top-6 right-0 text-xs uppercase tracking-widest text-muted">
            Target: 30%
          </span>
        </div>
        <div className="mt-6 flex items-center justify-between text-sm text-muted">
          <div>
            <p className="text-xs uppercase tracking-wide">Total Saved</p>
            <p className="mt-1 text-xl font-semibold text-white">
              $
              {transactions
                .filter((tx) => tx.category === "Savings")
                .reduce((sum, tx) => sum + tx.amount, 0)
                .toLocaleString()}
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs uppercase tracking-wide">Monthly Cash Flow</p>
            <p className="mt-1 text-xl font-semibold text-white">
              $
              {(overview.totalSpent +
                transactions
                  .filter((tx) => tx.category === "Savings")
                  .reduce((sum, tx) => sum + tx.amount, 0)
              ).toLocaleString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
