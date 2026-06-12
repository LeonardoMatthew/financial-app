import type { CategoryId } from '../../types';
import { getCategoryById } from '../../utils/categories';

const QUICK_CATEGORIES: CategoryId[] = ['food', 'meituan', 'transport', 'other'];

interface QuickAddButtonsProps {
  onQuickAdd: (category: CategoryId) => void;
}

export function QuickAddButtons({ onQuickAdd }: QuickAddButtonsProps) {
  return (
    <div className="grid grid-cols-4 gap-3 sm:grid-cols-4">
      {QUICK_CATEGORIES.map((id) => {
        const cat = getCategoryById(id);
        if (!cat) return null;
        return (
          <button
            key={id}
            onClick={() => onQuickAdd(id)}
            className="flex flex-col items-center gap-2 rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition-colors hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700"
          >
            <span className="text-2xl">{cat.emoji}</span>
            <span className="text-xs font-medium text-gray-700 dark:text-white">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
}
