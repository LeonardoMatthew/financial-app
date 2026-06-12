import { useMemo } from 'react';
import { useAppData } from '../context/AppDataContext';
import { useExpenses } from './useExpenses';
import { getMonthKey } from '../utils/dateHelpers';
import type { CategoryId } from '../types';

export function useBudget() {
  const { budgets, settings, setMonthlyBudget, setCategoryBudget } = useAppData();
  const { getExpensesByMonth } = useExpenses();

  const currentMonthKey = useMemo(() => getMonthKey(new Date()), []);

  const getBudgetForMonth = useMemo(
    () => (monthKey: string) => {
      const budget = budgets[monthKey];
      return budget?.total ?? settings.defaultMonthlyBudget;
    },
    [budgets, settings.defaultMonthlyBudget]
  );

  const getSpentForMonth = useMemo(
    () => (monthKey: string) => {
      return getExpensesByMonth(monthKey).reduce((sum, e) => sum + e.amount_cny, 0);
    },
    [getExpensesByMonth]
  );

  const getCategorySpent = useMemo(
    () => (monthKey: string, category: CategoryId) => {
      return getExpensesByMonth(monthKey)
        .filter((e) => e.category === category)
        .reduce((sum, e) => sum + e.amount_cny, 0);
    },
    [getExpensesByMonth]
  );

  const getCategoryBudget = useMemo(
    () => (monthKey: string, category: CategoryId) => {
      return budgets[monthKey]?.categories?.[category] ?? 0;
    },
    [budgets]
  );

  return {
    budgets,
    currentMonthKey,
    getBudgetForMonth,
    getSpentForMonth,
    getCategorySpent,
    getCategoryBudget,
    setMonthlyBudget,
    setCategoryBudget,
  };
}
