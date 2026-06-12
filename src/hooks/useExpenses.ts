import { useMemo } from 'react';
import { useAppData } from '../context/AppDataContext';
import { getMonthKey, getThisWeekRange, getLastWeekRange, getDateString } from '../utils/dateHelpers';
import type { CategoryId } from '../types';

export function useExpenses() {
  const { expenses, addExpense, deleteExpense, updateExpense } = useAppData();

  const getExpensesByMonth = useMemo(
    () => (monthKey: string) => expenses.filter((e) => e.date.startsWith(monthKey)),
    [expenses]
  );

  const getExpensesByDateRange = useMemo(
    () => (start: Date, end: Date) =>
      expenses.filter((e) => {
        const d = new Date(e.date);
        return d >= start && d <= end;
      }),
    [expenses]
  );

  const getTodayTotal = useMemo(() => {
    const today = getDateString(new Date());
    return expenses.filter((e) => e.date === today).reduce((sum, e) => sum + e.amount_cny, 0);
  }, [expenses]);

  const getMonthTotal = useMemo(() => {
    const monthKey = getMonthKey(new Date());
    return getExpensesByMonth(monthKey).reduce((sum, e) => sum + e.amount_cny, 0);
  }, [expenses, getExpensesByMonth]);

  const getLast10Expenses = useMemo(() => expenses.slice(0, 10), [expenses]);

  const getThisWeekTotal = useMemo(() => {
    const { start, end } = getThisWeekRange();
    return getExpensesByDateRange(start, end).reduce((sum, e) => sum + e.amount_cny, 0);
  }, [expenses, getExpensesByDateRange]);

  const getLastWeekTotal = useMemo(() => {
    const { start, end } = getLastWeekRange();
    return getExpensesByDateRange(start, end).reduce((sum, e) => sum + e.amount_cny, 0);
  }, [expenses, getExpensesByDateRange]);

  const getExpensesByCategory = useMemo(
    () => (monthKey: string, category: CategoryId) =>
      getExpensesByMonth(monthKey).filter((e) => e.category === category),
    [getExpensesByMonth]
  );

  return {
    expenses,
    addExpense,
    deleteExpense,
    updateExpense,
    getExpensesByMonth,
    getExpensesByDateRange,
    getTodayTotal,
    getMonthTotal,
    getLast10Expenses,
    getThisWeekTotal,
    getLastWeekTotal,
    getExpensesByCategory,
  };
}
