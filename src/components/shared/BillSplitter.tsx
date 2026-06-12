import { useState } from 'react';
import { Modal } from './Modal';
import { CURRENCY_SYMBOLS, convert } from '../../utils/currency';
import type { Currency } from '../../types';

const CURRENCIES: Currency[] = ['CNY', 'IDR', 'MYR', 'USD', 'SGD'];

export function BillSplitter({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [totalCny, setTotalCny] = useState('');
  const [people, setPeople] = useState('2');

  const total = parseFloat(totalCny) || 0;
  const numPeople = Math.max(1, parseInt(people, 10) || 1);
  const perPersonCny = total / numPeople;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => alert('Copied!'));
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Bill Splitter">
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-white">
            Total bill (CNY)
          </label>
          <input
            type="number"
            step="0.01"
            value={totalCny}
            onChange={(e) => setTotalCny(e.target.value)}
            placeholder="0"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-white">
            Number of people
          </label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="rounded-xl bg-gray-50 p-4 dark:bg-gray-700">
          <p className="mb-3 font-medium">Each person pays:</p>
          <div className="space-y-2">
            {CURRENCIES.map((currency) => {
              const converted = convert(perPersonCny, currency);
              const display =
                currency === 'IDR'
                  ? `${CURRENCY_SYMBOLS[currency]} ${Math.round(converted).toLocaleString()}`
                  : `${CURRENCY_SYMBOLS[currency]}${converted.toFixed(2)}`;
              return (
                <div key={currency} className="flex items-center justify-between">
                  <span>{currency}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{display}</span>
                    <button
                      onClick={() => copyToClipboard(display)}
                      className="rounded bg-accent px-2 py-1 text-xs text-white"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
}
