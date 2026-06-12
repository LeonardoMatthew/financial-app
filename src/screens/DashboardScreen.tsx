import { useState, useEffect } from 'react';
import { BudgetProgressBar } from '../components/dashboard/BudgetProgressBar';
import { StreakTracker } from '../components/dashboard/StreakTracker';
import { QuickAddButtons } from '../components/dashboard/QuickAddButtons';
import { RecentTransactions } from '../components/dashboard/RecentTransactions';
import { WeekComparisonCard } from '../components/dashboard/WeekComparisonCard';
import { SpendingInsights } from '../components/dashboard/SpendingInsights';
import { AddExpenseModal } from '../components/expenses/AddExpenseModal';
import { EditExpenseModal } from '../components/expenses/EditExpenseModal';
import { useExpenses } from '../hooks/useExpenses';
import { useCurrency } from '../hooks/useCurrency';
import type { CategoryId, Expense } from '../types';

interface DashboardScreenProps {
  onViewHistory: () => void;
  meituanQuickLogRequested?: boolean;
  onMeituanQuickLogHandled?: () => void;
}

export function DashboardScreen({
  onViewHistory,
  meituanQuickLogRequested,
  onMeituanQuickLogHandled,
}: DashboardScreenProps) {
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [preselectedCategory, setPreselectedCategory] = useState<CategoryId | undefined>();

  const { getTodayTotal } = useExpenses();
  const { formatAmount } = useCurrency();

  useEffect(() => {
    if (meituanQuickLogRequested) {
      setPreselectedCategory('meituan');
      setAddModalOpen(true);
      onMeituanQuickLogHandled?.();
    }
  }, [meituanQuickLogRequested, onMeituanQuickLogHandled]);

  const openAddModal = (category?: CategoryId) => {
    setPreselectedCategory(category);
    setAddModalOpen(true);
  };

  return (
    <div className="bg-gray-50 p-6 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Overview</h2>
          <button
            onClick={() => openAddModal()}
            className="flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 font-medium text-white shadow-sm transition-colors hover:bg-accent/90"
            aria-label="Add expense"
          >
            <span className="text-xl">+</span>
            Add expense
          </button>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-3">
          <BudgetProgressBar />
          <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
            <h3 className="mb-1 text-sm font-medium text-gray-500 dark:text-white">
              Today&apos;s spending
            </h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatAmount(getTodayTotal)}
            </p>
          </div>
          <WeekComparisonCard />
        </div>

        <StreakTracker />

        <QuickAddButtons onQuickAdd={openAddModal} />

        <SpendingInsights />

        <RecentTransactions onViewAll={onViewHistory} onEdit={setEditingExpense} />
      </div>

      <AddExpenseModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        preselectedCategory={preselectedCategory}
      />
      <EditExpenseModal
        isOpen={!!editingExpense}
        onClose={() => setEditingExpense(null)}
        expense={editingExpense}
      />
    </div>
  );
}
