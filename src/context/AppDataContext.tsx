import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Expense, MonthlyBudget, Settings, CategoryId } from '../types';
import { loadAppData, saveAppData } from '../utils/storage';
import type { AppData } from '../types';
interface AppDataContextValue {
  expenses: Expense[];
  budgets: Record<string, MonthlyBudget>;
  settings: Settings;
  importedFromFile: boolean;
  dismissImportBanner: () => void;
  addExpense: (expense: Omit<Expense, 'id' | 'created_at'>) => void;
  deleteExpense: (id: string) => void;
  updateExpense: (id: string, updates: Partial<Expense>) => void;
  setMonthlyBudget: (monthKey: string, total: number) => void;
  setCategoryBudget: (monthKey: string, category: CategoryId, amount: number) => void;
  updateSettings: (updates: Partial<Settings>) => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => loadAppData());
  const [importAttempted, setImportAttempted] = useState(false);
  const [importedFromFile, setImportedFromFile] = useState(false);

  useEffect(() => {
    saveAppData(data);
  }, [data]);

  useEffect(() => {
    const applyTheme = () => {
      const { theme } = data.settings;
      const isDark =
        theme === 'dark' ||
        (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      document.documentElement.classList.toggle('dark', isDark);
    };
    applyTheme();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', applyTheme);
    return () => mq.removeEventListener('change', applyTheme);
  }, [data.settings.theme]);

  useEffect(() => {
    if (importAttempted) return;
    const hasData = data.expenses.length > 0 || Object.keys(data.budgets).length > 0;
    if (hasData) {
      setImportAttempted(true);
      return;
    }
    const api = (window as unknown as { electronAPI?: { readImportFile: () => Promise<{ success: boolean; data?: AppData }> } }).electronAPI;
    if (!api?.readImportFile) {
      setImportAttempted(true);
      return;
    }
    setImportAttempted(true);
    api.readImportFile().then((result) => {
      if (result.success && result.data) {
        const parsed = result.data;
        setData({
          expenses: parsed.expenses ?? [],
          budgets: parsed.budgets ?? {},
          settings: {
            currency: parsed.settings?.currency ?? 'CNY',
            name: parsed.settings?.name ?? '',
            university: parsed.settings?.university ?? '',
            home_country: parsed.settings?.home_country ?? '🇮🇩',
            defaultMonthlyBudget: parsed.settings?.defaultMonthlyBudget ?? 2000,
            theme: parsed.settings?.theme ?? 'system',
          },
        });
        setImportedFromFile(true);
      }
    });
  }, [importAttempted, data.expenses.length, data.budgets, data.settings]);

  const addExpense = useCallback((expense: Omit<Expense, 'id' | 'created_at'>) => {
    const newExpense: Expense = {
      ...expense,
      id: uuidv4(),
      created_at: new Date().toISOString(),
    };
    setData((prev) => ({ ...prev, expenses: [newExpense, ...prev.expenses] }));
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  }, []);

  const updateExpense = useCallback((id: string, updates: Partial<Expense>) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.map((e) => (e.id === id ? { ...e, ...updates } : e)),
    }));
  }, []);

  const setMonthlyBudget = useCallback((monthKey: string, total: number) => {
    setData((prev) => ({
      ...prev,
      budgets: {
        ...prev.budgets,
        [monthKey]: { ...prev.budgets[monthKey], total, categories: prev.budgets[monthKey]?.categories ?? {} },
      },
    }));
  }, []);

  const setCategoryBudget = useCallback((monthKey: string, category: CategoryId, amount: number) => {
    setData((prev) => {
      const existing = prev.budgets[monthKey] ?? { total: 0, categories: {} };
      const categories = { ...existing.categories, [category]: amount };
      return {
        ...prev,
        budgets: { ...prev.budgets, [monthKey]: { ...existing, categories } },
      };
    });
  }, []);

  const updateSettings = useCallback((updates: Partial<Settings>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...updates },
    }));
  }, []);

  const dismissImportBanner = useCallback(() => setImportedFromFile(false), []);

  const value: AppDataContextValue = {
    expenses: data.expenses,
    budgets: data.budgets,
    settings: data.settings,
    importedFromFile,
    dismissImportBanner,
    addExpense,
    deleteExpense,
    updateExpense,
    setMonthlyBudget,
    setCategoryBudget,
    updateSettings,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
