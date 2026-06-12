import { useState, useMemo } from 'react';
import { ExpenseItem } from '../components/expenses/ExpenseItem';
import { EditExpenseModal } from '../components/expenses/EditExpenseModal';
import { EmptyState } from '../components/shared/EmptyState';
import { useExpenses } from '../hooks/useExpenses';
import { useCurrency } from '../hooks/useCurrency';
import { exportToCSV, downloadFile, getExportFilename } from '../utils/exportData';
import { getCalendarDaysForMonth } from '../utils/dateHelpers';
import { format } from 'date-fns';
import { CATEGORIES } from '../utils/categories';
import type { CategoryId, PaymentMethod } from '../types';

export function HistoryScreen() {
  const { expenses } = useExpenses();
  const [editingExpense, setEditingExpense] = useState<(typeof expenses)[0] | null>(null);
  const { formatAmount } = useCurrency();

  const [categoryFilter, setCategoryFilter] = useState<CategoryId | 'all'>('all');
  const [paymentFilter, setPaymentFilter] = useState<PaymentMethod | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
      if (paymentFilter !== 'all' && e.payment_method !== paymentFilter) return false;
      if (searchQuery && !e.note.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    });
  }, [expenses, categoryFilter, paymentFilter, searchQuery]);

  const days = getCalendarDaysForMonth(calendarMonth);
  const spendingByDay = useMemo(() => {
    const map: Record<string, number> = {};
    filteredExpenses.forEach((e) => {
      if (e.date.startsWith(format(calendarMonth, 'yyyy-MM'))) {
        map[e.date] = (map[e.date] || 0) + e.amount_cny;
      }
    });
    return map;
  }, [filteredExpenses, calendarMonth]);

  const maxSpending = Math.max(...Object.values(spendingByDay), 1);

  const handleExportCSV = () => {
    const csv = exportToCSV(filteredExpenses);
    downloadFile(csv, getExportFilename('expenses') + '.csv', 'text/csv');
  };

  return (
    <div className="bg-gray-50 p-6 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="space-y-6">
        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
          <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
            Calendar heatmap
          </h3>
          <div className="mb-2 flex items-center justify-between">
            <button
              onClick={() =>
                setCalendarMonth(
                  new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1)
                )
              }
              className="text-accent"
            >
              ←
            </button>
            <span className="font-medium text-gray-900 dark:text-white">{format(calendarMonth, 'MMMM yyyy')}</span>
            <button
              onClick={() =>
                setCalendarMonth(
                  new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1)
                )
              }
              className="text-accent"
            >
              →
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {days.map((d) => {
              const dateStr = format(d, 'yyyy-MM-dd');
              const amount = spendingByDay[dateStr] || 0;
              const intensity = amount > 0 ? Math.min(amount / maxSpending, 1) : 0;
              return (
                <div
                  key={dateStr}
                  className={`aspect-square rounded text-center text-xs text-gray-900 dark:text-white ${
                    amount === 0 ? 'bg-gray-200/50 dark:bg-gray-700/50' : ''
                  }`}
                  style={
                    amount > 0
                      ? { backgroundColor: `rgba(79, 70, 229, ${0.2 + intensity * 0.8})` }
                      : undefined
                  }
                  title={`${dateStr}: ¥${amount.toFixed(2)}`}
                >
                  {d.getDate()}
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
          <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">Filters</h3>
          <input
            type="text"
            placeholder="Search by note..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="mb-3 w-full rounded-xl border border-gray-300 px-4 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
          <div className="flex flex-wrap gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as CategoryId | 'all')}
              className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.label}
                </option>
              ))}
            </select>
            <select
              value={paymentFilter}
              onChange={(e) => setPaymentFilter(e.target.value as PaymentMethod | 'all')}
              className="rounded-lg border border-gray-300 px-3 py-2 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            >
              <option value="all">All payment methods</option>
              <option value="cash">Cash</option>
              <option value="alipay">Alipay</option>
              <option value="wechat_pay">WeChat Pay</option>
              <option value="card">Card</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
          </div>
        </div>
        </div>

        <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white">Transactions</h3>
            <p className="text-xs text-gray-500 dark:text-white">Click a transaction to edit or delete</p>
          </div>
          <button
            onClick={handleExportCSV}
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white"
          >
            Export CSV
          </button>
        </div>

        {filteredExpenses.length === 0 ? (
          <EmptyState emoji="📭" message="No matching transactions" />
        ) : (
          <div className="space-y-2">
            {filteredExpenses.map((expense) => (
              <ExpenseItem
                key={expense.id}
                expense={expense}
                formatAmount={formatAmount}
                onEdit={setEditingExpense}
              />
            ))}
          </div>
        )}
        </div>
        </div>
      </div>

      <EditExpenseModal
        isOpen={!!editingExpense}
        onClose={() => setEditingExpense(null)}
        expense={editingExpense}
      />
    </div>
  );
}
