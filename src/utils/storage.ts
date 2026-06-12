import type { AppData } from '../types';

const STORAGE_KEY = 'student-finance-tracker-data';

const DEFAULT_SETTINGS = {
  currency: 'CNY' as const,
  name: '',
  university: '',
  home_country: '🇮🇩',
  defaultMonthlyBudget: 2000,
  theme: 'system' as const,
};

export function loadAppData(): AppData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        expenses: [],
        budgets: {},
        settings: DEFAULT_SETTINGS,
      };
    }
    const parsed = JSON.parse(raw) as Partial<AppData>;
    return {
      expenses: parsed.expenses ?? [],
      budgets: parsed.budgets ?? {},
      settings: { ...DEFAULT_SETTINGS, ...parsed.settings },
    };
  } catch {
    return {
      expenses: [],
      budgets: {},
      settings: DEFAULT_SETTINGS,
    };
  }
}

export function saveAppData(data: AppData): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
