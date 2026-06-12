import { useExpenses } from '../../hooks/useExpenses';
import { useCurrency } from '../../hooks/useCurrency';

export function WeekComparisonCard() {
  const { getThisWeekTotal, getLastWeekTotal } = useExpenses();
  const { formatAmount } = useCurrency();

  const thisWeek = getThisWeekTotal;
  const lastWeek = getLastWeekTotal;
  const delta = lastWeek > 0 ? ((thisWeek - lastWeek) / lastWeek) * 100 : 0;

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
      <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
        This week vs last week
      </h3>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {formatAmount(thisWeek)}
          </p>
          <p className="text-sm text-gray-500 dark:text-white">This week</p>
        </div>
        <div className="text-right">
          <p className="text-lg font-medium text-gray-600 dark:text-white">
            {formatAmount(lastWeek)}
          </p>
          <p className="text-sm text-gray-500 dark:text-white">Last week</p>
          {lastWeek > 0 && (
            <p
              className={`mt-1 text-sm font-medium ${
                delta > 0 ? 'text-red-500' : delta < 0 ? 'text-green-500' : 'text-gray-500 dark:text-white'
              }`}
            >
              {delta > 0 ? '↑' : delta < 0 ? '↓' : '→'} {Math.abs(delta).toFixed(0)}%
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
