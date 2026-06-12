import { subDays, format } from 'date-fns';
import type { Expense } from '../types';

export function getExpenseStreak(expenses: Expense[]): number {
  const datesWithExpenses = new Set(
    expenses.map((e) => e.date).filter(Boolean)
  );
  if (datesWithExpenses.size === 0) return 0;

  const today = format(new Date(), 'yyyy-MM-dd');
  if (!datesWithExpenses.has(today)) return 0;

  let streak = 0;
  let checkDate = new Date();

  while (true) {
    const dateStr = format(checkDate, 'yyyy-MM-dd');
    if (datesWithExpenses.has(dateStr)) {
      streak++;
      checkDate = subDays(checkDate, 1);
    } else {
      break;
    }
  }

  return streak;
}
