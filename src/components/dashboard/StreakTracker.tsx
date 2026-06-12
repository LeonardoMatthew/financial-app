import { subDays, format } from 'date-fns';
import { useExpenses } from '../../hooks/useExpenses';

export function StreakTracker() {
  const { expenses } = useExpenses();
  const datesWithExpenses = new Set(expenses.map((e) => e.date));
  const today = format(new Date(), 'yyyy-MM-dd');

  let streak = 0;
  if (datesWithExpenses.has(today)) {
    let checkDate = new Date();
    while (true) {
      const dateStr = format(checkDate, 'yyyy-MM-dd');
      if (datesWithExpenses.has(dateStr)) {
        streak++;
        checkDate = subDays(checkDate, 1);
      } else break;
    }
  }

  if (streak === 0) return null;

  return (
    <div className="rounded-xl bg-white p-4 shadow-sm dark:bg-gray-800">
      <p className="text-center font-medium text-gray-900 dark:text-white">
        You&apos;ve logged expenses {streak} day{streak !== 1 ? 's' : ''} in a row 🔥
      </p>
    </div>
  );
}
