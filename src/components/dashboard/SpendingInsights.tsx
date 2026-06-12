import { useMemo } from 'react';
import { useExpenses } from '../../hooks/useExpenses';
import { getThisWeekRange, getLastWeekRange } from '../../utils/dateHelpers';
import { getCategoryById } from '../../utils/categories';
import type { CategoryId } from '../../types';

export function SpendingInsights() {
  const { getExpensesByDateRange } = useExpenses();
  const thisWeekRange = getThisWeekRange();
  const lastWeekRange = getLastWeekRange();

  const thisWeekExpenses = getExpensesByDateRange(thisWeekRange.start, thisWeekRange.end);
  const lastWeekExpenses = getExpensesByDateRange(lastWeekRange.start, lastWeekRange.end);

  const insight = useMemo(() => {
    const categoryIds: CategoryId[] = [
      'food',
      'meituan',
      'transport',
      'groceries',
      'entertainment',
    ];
    for (const catId of categoryIds) {
      const thisSpent = thisWeekExpenses
        .filter((e) => e.category === catId)
        .reduce((s, e) => s + e.amount_cny, 0);
      const lastSpent = lastWeekExpenses
        .filter((e) => e.category === catId)
        .reduce((s, e) => s + e.amount_cny, 0);
      if (lastSpent > 0 && thisSpent >= lastSpent * 1.4) {
        const cat = getCategoryById(catId);
        const pct = Math.round(((thisSpent - lastSpent) / lastSpent) * 100);
        return `You spent ${pct}% more on ${cat?.label ?? catId} this week. Consider cooking at home!`;
      }
    }
    return null;
  }, [thisWeekExpenses, lastWeekExpenses]);

  if (!insight) return null;

  return (
    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-900/20">
      <p className="text-sm font-medium text-amber-800 dark:text-amber-200">💡 {insight}</p>
    </div>
  );
}
