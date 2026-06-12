import type { Expense } from '../../types';
import { ExpenseItem } from '../expenses/ExpenseItem';
import { EmptyState } from '../shared/EmptyState';
import { useExpenses } from '../../hooks/useExpenses';
import { useCurrency } from '../../hooks/useCurrency';

interface RecentTransactionsProps {
  onViewAll: () => void;
  onEdit?: (expense: Expense) => void;
}

export function RecentTransactions({ onViewAll, onEdit }: RecentTransactionsProps) {
  const { getLast10Expenses } = useExpenses();
  const { formatAmount } = useCurrency();
  const expenses = getLast10Expenses;

  if (expenses.length === 0) {
    return (
      <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
        </div>
        <EmptyState emoji="📭" message="No expenses yet" />
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
        <button
          onClick={onViewAll}
          className="text-sm font-medium text-accent hover:underline"
        >
          View all
        </button>
      </div>
      <div className="space-y-2">
        {expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            formatAmount={formatAmount}
            onEdit={onEdit}
          />
        ))}
      </div>
    </div>
  );
}
