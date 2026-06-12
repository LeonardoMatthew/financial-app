import { useBudget } from '../../hooks/useBudget';
import { useCurrency } from '../../hooks/useCurrency';
import { format } from 'date-fns';

export function BudgetProgressBar() {
  const { currentMonthKey, getBudgetForMonth, getSpentForMonth } = useBudget();
  const { formatAmount } = useCurrency();
  const budget = getBudgetForMonth(currentMonthKey);
  const spent = getSpentForMonth(currentMonthKey);
  const percent = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;

  const barColor =
    percent >= 100 ? 'bg-red-500' : percent >= 80 ? 'bg-amber-500' : 'bg-green-500';

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-gray-900 dark:text-white">
          {format(new Date(), 'MMMM yyyy')}
        </h3>
        <span className="text-sm text-gray-500 dark:text-white">
          {formatAmount(spent)} / {formatAmount(budget)}
        </span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
        <div
          className={`h-full transition-all duration-500 ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
