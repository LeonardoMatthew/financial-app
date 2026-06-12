import { useState } from 'react';
import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import { getDaysRemaining } from '../utils/dateHelpers';
import { format } from 'date-fns';
import { CATEGORIES } from '../utils/categories';

export function BudgetScreen() {
  const {
    currentMonthKey,
    getBudgetForMonth,
    getSpentForMonth,
    getCategorySpent,
    getCategoryBudget,
    setMonthlyBudget,
    setCategoryBudget,
  } = useBudget();
  const { formatAmount } = useCurrency();

  const budget = getBudgetForMonth(currentMonthKey);
  const spent = getSpentForMonth(currentMonthKey);
  const percent = budget > 0 ? Math.min((spent / budget) * 100, 100) : 0;
  const daysRemaining = getDaysRemaining(new Date());
  const dailyAverage = daysRemaining > 0 ? spent / (new Date().getDate()) : 0;
  const estimatedEndOfMonth = dailyAverage * new Date().getDate() + dailyAverage * daysRemaining;

  const [budgetInput, setBudgetInput] = useState(budget.toString());

  const handleSaveBudget = () => {
    const num = parseFloat(budgetInput);
    if (!isNaN(num) && num >= 0) {
      setMonthlyBudget(currentMonthKey, num);
    }
  };

  const ringColor =
    percent >= 100 ? '#EF4444' : percent >= 90 ? '#F59E0B' : percent >= 70 ? '#F59E0B' : '#10B981';
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  return (
    <div className="bg-gray-50 p-6 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <h2 className="mb-4 text-xl font-semibold text-gray-900 dark:text-white">
            Monthly budget
          </h2>
          <div className="flex gap-2">
            <input
              type="number"
              value={budgetInput}
              onChange={(e) => setBudgetInput(e.target.value)}
              onBlur={handleSaveBudget}
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
            />
            <button
              onClick={handleSaveBudget}
              className="rounded-xl bg-accent px-4 py-3 font-medium text-white"
            >
              Save
            </button>
          </div>
        </div>

        <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <div className="relative h-40 w-40">
            <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="#E5E7EB"
                strokeWidth="8"
                className="dark:stroke-gray-600"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke={ringColor}
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-gray-900 dark:text-white">
                {percent.toFixed(0)}%
              </span>
              <span className="text-xs text-gray-500 dark:text-white">used</span>
            </div>
          </div>
          <p className="mt-2 text-sm text-gray-500 dark:text-white">
            {formatAmount(spent)} of {formatAmount(budget)}
          </p>
        </div>

        {(percent >= 70 || percent >= 90 || percent >= 100) && (
          <div
            className={`rounded-xl p-4 ${
              percent >= 100
                ? 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300'
                : 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300'
            }`}
          >
            <p className="font-medium">
              {percent >= 100
                ? 'Budget exceeded! Consider reducing spending.'
                : percent >= 90
                  ? 'You have used 90%+ of your budget. Be careful!'
                  : 'You have used 70%+ of your budget.'}
            </p>
          </div>
        )}

        <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-gray-800">
          <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
            Spending forecast
          </h3>
          <p className="text-sm text-gray-500 dark:text-white">
            {daysRemaining} days remaining in {format(new Date(), 'MMMM')}
          </p>
          <p className="mt-2 text-lg font-medium text-gray-900 dark:text-white">
            Estimated end-of-month: {formatAmount(estimatedEndOfMonth)}
          </p>
          <p className="text-xs text-gray-500 dark:text-white">
            Based on daily average of {formatAmount(dailyAverage)}
          </p>
        </div>

        <div className="rounded-2xl bg-white p-4 shadow-sm dark:bg-gray-800">
          <h3 className="mb-3 font-semibold text-gray-900 dark:text-white">
            Per-category budgets (optional)
          </h3>
          <div className="space-y-3">
            {CATEGORIES.map((cat) => {
              const catSpent = getCategorySpent(currentMonthKey, cat.id);
              const catBudget = getCategoryBudget(currentMonthKey, cat.id);
              const catPercent = catBudget > 0 ? (catSpent / catBudget) * 100 : 0;
              return (
                <div key={cat.id} className="rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-gray-900 dark:text-white">
                      {cat.emoji} {cat.label}
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Limit"
                        defaultValue={catBudget || undefined}
                        onBlur={(e) => {
                          const v = parseFloat(e.target.value);
                          if (!isNaN(v) && v >= 0)
                            setCategoryBudget(currentMonthKey, cat.id, v);
                        }}
                        className="w-20 rounded border border-gray-300 px-2 py-1 text-sm dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder:text-gray-400"
                      />
                      <span className="text-sm text-gray-500 dark:text-white">
                        {formatAmount(catSpent)}
                        {catBudget > 0 && ` / ${formatAmount(catBudget)}`}
                      </span>
                    </div>
                  </div>
                  {catBudget > 0 && (
                    <div className="h-1.5 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                      <div
                        className="h-full bg-accent transition-all"
                        style={{ width: `${Math.min(catPercent, 100)}%` }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
