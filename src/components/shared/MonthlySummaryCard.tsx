import { useRef } from 'react';
import { Modal } from './Modal';
import { useExpenses } from '../../hooks/useExpenses';
import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import { useSettings } from '../../hooks/useSettings';
import { getMonthKey } from '../../utils/dateHelpers';
import { getExpenseStreak } from '../../utils/streak';
import { CATEGORIES } from '../../utils/categories';
import { format } from 'date-fns';

export function MonthlySummaryCard({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { expenses, getExpensesByMonth } = useExpenses();
  const { getBudgetForMonth, getSpentForMonth } = useBudget();
  const { formatAmount } = useCurrency();
  const { settings } = useSettings();

  const currentMonthKey = getMonthKey(new Date());
  const monthExpenses = getExpensesByMonth(currentMonthKey);
  const totalSpent = getSpentForMonth(currentMonthKey);
  const budget = getBudgetForMonth(currentMonthKey);
  const streak = getExpenseStreak(expenses);

  const topCategory = (() => {
    const byCat: Record<string, number> = {};
    monthExpenses.forEach((e) => {
      byCat[e.category] = (byCat[e.category] || 0) + e.amount_cny;
    });
    const entries = Object.entries(byCat);
    if (entries.length === 0) return null;
    const [id, amount] = entries.reduce((a, b) => (a[1] > b[1] ? a : b));
    const cat = CATEGORIES.find((c) => c.id === id);
    return { label: cat?.label ?? id, amount };
  })();

  const handleExportPNG = () => {
    if (!cardRef.current) return;
    import('html2canvas').then(({ default: html2canvas }) => {
      html2canvas(cardRef.current!).then((canvas) => {
        const link = document.createElement('a');
        link.download = `monthly-summary-${currentMonthKey}.png`;
        link.href = canvas.toDataURL('image/png');
        link.click();
      });
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Monthly Summary">
      <div className="space-y-4">
        <div
          ref={cardRef}
          className="rounded-2xl bg-gradient-to-br from-accent to-purple-600 p-6 text-white"
        >
          <h3 className="text-xl font-bold">{format(new Date(), 'MMMM yyyy')}</h3>
          <p className="mt-2 text-3xl font-bold">{formatAmount(totalSpent)}</p>
          <p className="text-sm opacity-90">Total spent</p>
          <div className="mt-4 flex justify-between text-sm">
            <span>Budget: {formatAmount(budget)}</span>
            {topCategory && (
              <span>Top: {topCategory.label} ({formatAmount(topCategory.amount)})</span>
            )}
          </div>
          {streak > 0 && (
            <p className="mt-2 text-sm">🔥 {streak} day streak</p>
          )}
          {settings.name && (
            <p className="mt-2 text-sm opacity-80">{settings.name} • {settings.university || 'Student'}</p>
          )}
        </div>
        <button
          onClick={handleExportPNG}
          className="w-full rounded-xl bg-accent py-3 font-medium text-white"
        >
          Export as PNG
        </button>
      </div>
    </Modal>
  );
}
