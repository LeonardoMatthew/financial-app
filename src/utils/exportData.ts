import type { Expense, AppData } from '../types';
import { format } from 'date-fns';

export function exportToCSV(expenses: Expense[]): string {
  const headers = ['Date', 'Category', 'Amount (CNY)', 'Note', 'Payment Method'];
  const rows = expenses.map((e) => [
    e.date,
    e.category,
    e.amount_cny.toString(),
    e.note,
    e.payment_method,
  ]);
  const csvContent = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join(
    '\n'
  );
  return csvContent;
}

export function exportToJSON(data: AppData): string {
  return JSON.stringify(data, null, 2);
}

export function importFromJSON(json: string): AppData {
  return JSON.parse(json) as AppData;
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function getExportFilename(prefix: string): string {
  return `${prefix}_${format(new Date(), 'yyyy-MM-dd_HH-mm')}`;
}
