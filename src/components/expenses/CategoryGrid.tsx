import { CATEGORIES } from '../../utils/categories';
import type { CategoryId } from '../../types';

interface CategoryGridProps {
  selected: CategoryId | null;
  onSelect: (id: CategoryId) => void;
}

export function CategoryGrid({ selected, onSelect }: CategoryGridProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          className={`flex flex-col items-center gap-1 rounded-xl p-3 transition-all ${
            selected === cat.id
              ? 'ring-2 ring-accent'
              : 'hover:bg-gray-100 dark:hover:bg-gray-700'
          }`}
          style={
            selected === cat.id
              ? { backgroundColor: `${cat.color}20`, borderColor: cat.color }
              : undefined
          }
        >
          <span className="text-2xl">{cat.emoji}</span>
          <span className="text-xs font-medium text-gray-700 dark:text-white">{cat.label}</span>
        </button>
      ))}
    </div>
  );
}
