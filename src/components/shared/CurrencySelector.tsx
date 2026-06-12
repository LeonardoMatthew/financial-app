import { useSettings } from '../../hooks/useSettings';
import { CURRENCY_SYMBOLS } from '../../utils/currency';
import type { Currency } from '../../types';

const CURRENCIES: Currency[] = ['CNY', 'IDR', 'MYR', 'USD', 'SGD'];

export function CurrencySelector() {
  const { settings, updateSettings } = useSettings();

  return (
    <select
      value={settings.currency}
      onChange={(e) => updateSettings({ currency: e.target.value as Currency })}
      className="rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent dark:border-gray-600 dark:bg-gray-700 dark:text-white"
    >
      {CURRENCIES.map((c) => (
        <option key={c} value={c}>
          {c} {CURRENCY_SYMBOLS[c]}
        </option>
      ))}
    </select>
  );
}
