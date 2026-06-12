import type { CategoryId } from '../types';

export interface Category {
  id: CategoryId;
  label: string;
  emoji: string;
  color: string;
}

export const CATEGORIES: Category[] = [
  { id: 'food', label: 'Food', emoji: '🍜', color: '#F97316' },
  { id: 'meituan', label: 'Meituan', emoji: '📦', color: '#F5A623' },
  { id: 'transport', label: 'Transport', emoji: '🚇', color: '#3B82F6' },
  { id: 'groceries', label: 'Groceries', emoji: '🛒', color: '#10B981' },
  { id: 'education', label: 'Education', emoji: '📚', color: '#8B5CF6' },
  { id: 'rent', label: 'Rent', emoji: '🏠', color: '#6B7280' },
  { id: 'entertainment', label: 'Fun', emoji: '🎉', color: '#EC4899' },
  { id: 'health', label: 'Health', emoji: '💊', color: '#EF4444' },
  { id: 'travel', label: 'Travel', emoji: '✈️', color: '#0EA5E9' },
  { id: 'subscriptions', label: 'Subscriptions', emoji: '📱', color: '#A855F7' },
  { id: 'remittance', label: 'Remittance', emoji: '🔁', color: '#14B8A6' },
  { id: 'other', label: 'Other', emoji: '💬', color: '#9CA3AF' },
];

export function getCategoryById(id: CategoryId): Category | undefined {
  return CATEGORIES.find((c) => c.id === id);
}
