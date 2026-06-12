import type { Currency } from '../types';

export const EXCHANGE_RATES: Record<Currency, number> = {
  CNY: 1,
  IDR: 2200,
  MYR: 0.65,
  USD: 0.14,
  SGD: 0.19,
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  CNY: '¥',
  IDR: 'Rp',
  MYR: 'RM',
  USD: '$',
  SGD: 'S$',
};

export function convert(amountCNY: number, toCurrency: Currency): number {
  return amountCNY * EXCHANGE_RATES[toCurrency];
}

export function formatAmount(amountCNY: number, currency: Currency): string {
  const converted = convert(amountCNY, currency);
  const symbol = CURRENCY_SYMBOLS[currency];
  if (currency === 'IDR') return `${symbol} ${Math.round(converted).toLocaleString()}`;
  return `${symbol}${converted.toFixed(2)}`;
}
