import { useSettings } from './useSettings';
import { formatAmount, convert } from '../utils/currency';
import type { Currency } from '../types';

export function useCurrency() {
  const { settings } = useSettings();
  const currency = settings.currency;

  return {
    currency,
    formatAmount: (amountCNY: number) => formatAmount(amountCNY, currency),
    convert: (amountCNY: number, toCurrency?: Currency) =>
      convert(amountCNY, toCurrency ?? currency),
  };
}
