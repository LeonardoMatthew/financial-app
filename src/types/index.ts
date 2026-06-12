export type Currency = 'CNY' | 'IDR' | 'MYR' | 'USD' | 'SGD';

export type PaymentMethod = 'cash' | 'alipay' | 'wechat_pay' | 'card' | 'bank_transfer';

export type CategoryId =
  | 'food'
  | 'meituan'
  | 'transport'
  | 'groceries'
  | 'education'
  | 'rent'
  | 'entertainment'
  | 'health'
  | 'travel'
  | 'subscriptions'
  | 'remittance'
  | 'other';

export interface Expense {
  id: string;
  amount_cny: number;
  category: CategoryId;
  note: string;
  date: string;
  payment_method: PaymentMethod;
  created_at: string;
}

export interface MonthlyBudget {
  total: number;
  categories: Partial<Record<CategoryId, number>>;
}

export interface Settings {
  currency: Currency;
  name: string;
  university: string;
  home_country: string;
  defaultMonthlyBudget: number;
  theme: 'light' | 'dark' | 'system';
}

export interface AppData {
  expenses: Expense[];
  budgets: Record<string, MonthlyBudget>;
  settings: Settings;
}
