import { useState } from 'react';
import { Modal } from './Modal';
import { CURRENCY_SYMBOLS, convert } from '../../utils/currency';
import type { Currency } from '../../types';

const TARGET_CURRENCIES: Currency[] = ['IDR', 'MYR', 'USD', 'SGD'];

export function RemittanceCalculator({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [cnyAmount, setCnyAmount] = useState('');

  const amount = parseFloat(cnyAmount) || 0;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert('Copied!');
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Remittance Calculator">
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-white">
            Amount in CNY
          </label>
          <input
            type="number"
            step="0.01"
            value={cnyAmount}
            onChange={(e) => setCnyAmount(e.target.value)}
            placeholder="0"
            className="w-full rounded-xl border border-gray-300 px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
          />
        </div>

        <div className="space-y-2">
          {TARGET_CURRENCIES.map((currency) => {
            const converted = convert(amount, currency);
            const display =
              currency === 'IDR'
                ? `${CURRENCY_SYMBOLS[currency]} ${Math.round(converted).toLocaleString()}`
                : `${CURRENCY_SYMBOLS[currency]}${converted.toFixed(2)}`;
            return (
              <div
                key={currency}
                className="flex items-center justify-between rounded-xl bg-gray-50 p-3 dark:bg-gray-700"
              >
                <span className="font-medium">{currency}</span>
                <div className="flex items-center gap-2">
                  <span>{display}</span>
                  <button
                    onClick={() => copyToClipboard(display)}
                    className="rounded-lg bg-accent px-3 py-1 text-sm text-white"
                  >
                    Copy
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Modal>
  );
}
