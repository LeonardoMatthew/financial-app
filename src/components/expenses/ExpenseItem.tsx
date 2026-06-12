import type { Expense } from '../../types';
import { getCategoryById } from '../../utils/categories';
import { formatDisplayDate } from '../../utils/dateHelpers';

interface ExpenseItemProps {
  expense: Expense;
  formatAmount: (amountCNY: number) => string;
  onEdit?: (expense: Expense) => void;
}

export function ExpenseItem({ expense, formatAmount, onEdit }: ExpenseItemProps) {
  const category = getCategoryById(expense.category);

  return (
    <div
      role={onEdit ? 'button' : undefined}
      onClick={onEdit ? () => onEdit(expense) : undefined}
      className={`flex items-center gap-3 rounded-xl bg-white p-3 shadow-sm dark:bg-gray-800 ${
        onEdit ? 'cursor-pointer transition-colors hover:bg-gray-50 dark:hover:bg-gray-700' : ''
      }`}
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-lg text-xl"
        style={{ backgroundColor: `${category?.color}20` }}
      >
        {category?.emoji ?? '💬'}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-gray-900 dark:text-white">{category?.label ?? 'Other'}</p>
        <p className="truncate text-sm text-gray-500 dark:text-white">
          {expense.note || 'No note'}
        </p>
      </div>
      <div className="flex items-center gap-2 text-right">
        <div>
          <p className="font-semibold text-gray-900 dark:text-white">
            {formatAmount(expense.amount_cny)}
          </p>
          <p className="text-xs text-gray-500 dark:text-white">
            {formatDisplayDate(expense.date)}
          </p>
        </div>
        {onEdit && (
          <span className="text-gray-400 dark:text-white" title="Click to edit">
            ✏️
          </span>
        )}
      </div>
    </div>
  );
}
