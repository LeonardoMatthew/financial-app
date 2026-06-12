import { useState, useEffect } from 'react';
import { Modal } from '../shared/Modal';
import { CategoryGrid } from './CategoryGrid';
import { useExpenses } from '../../hooks/useExpenses';
import { getDateString } from '../../utils/dateHelpers';
import type { CategoryId, PaymentMethod } from '../../types';

const PAYMENT_METHODS: { id: PaymentMethod; label: string }[] = [
  { id: 'cash', label: 'Cash' },
  { id: 'alipay', label: 'Alipay' },
  { id: 'wechat_pay', label: 'WeChat Pay' },
  { id: 'card', label: 'Card' },
  { id: 'bank_transfer', label: 'Bank Transfer' },
];

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedCategory?: CategoryId;
}

export function AddExpenseModal({ isOpen, onClose, preselectedCategory }: AddExpenseModalProps) {
  const { addExpense } = useExpenses();

  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<CategoryId | null>(preselectedCategory ?? null);
  const [date, setDate] = useState(getDateString(new Date()));
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('alipay');

  useEffect(() => {
    if (isOpen) {
      setAmount('');
      setCategory(preselectedCategory ?? null);
      setDate(getDateString(new Date()));
      setNote('');
      setPaymentMethod('alipay');
    }
  }, [isOpen, preselectedCategory]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0 || !category) return;

    addExpense({
      amount_cny: numAmount,
      category,
      note: note.trim(),
      date,
      payment_method: paymentMethod,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Expense">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-white">
            Amount (CNY)
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            required
            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-lg focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-white">
            Category
          </label>
          <CategoryGrid selected={category} onSelect={setCategory} />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-white">
            Date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-white">
            Note (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g. Meituan - noodles"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-white">
            Payment method
          </label>
          <div className="flex flex-wrap gap-2">
            {PAYMENT_METHODS.map((pm) => (
              <button
                key={pm.id}
                type="button"
                onClick={() => setPaymentMethod(pm.id)}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                  paymentMethod === pm.id
                    ? 'bg-accent text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-600 dark:text-white dark:hover:bg-gray-500'
                }`}
              >
                {pm.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={!amount || !category}
          className="w-full rounded-xl bg-accent py-3 font-semibold text-white transition-colors hover:bg-accent/90 disabled:opacity-50"
        >
          Save Expense
        </button>
      </form>
    </Modal>
  );
}
