import { useRef, useState } from 'react';
import { useSettings } from '../hooks/useSettings';
import { CurrencySelector } from '../components/shared/CurrencySelector';
import { RemittanceCalculator } from '../components/shared/RemittanceCalculator';
import { BillSplitter } from '../components/shared/BillSplitter';
import { MonthlySummaryCard } from '../components/shared/MonthlySummaryCard';
import { exportToJSON, importFromJSON, downloadFile, getExportFilename } from '../utils/exportData';
import { loadAppData, saveAppData } from '../utils/storage';
const COUNTRY_FLAGS = ['🇮🇩', '🇲🇾', '🇺🇸', '🇸🇬', '🇨🇳', '🇮🇳', '🇰🇷', '🇯🇵', '🇬🇧', '🇦🇺'];

export function SettingsScreen({ onClose }: { onClose: () => void }) {
  const { settings, updateSettings } = useSettings();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [remittanceOpen, setRemittanceOpen] = useState(false);
  const [billSplitterOpen, setBillSplitterOpen] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  const handleExportJSON = () => {
    const data = loadAppData();
    const json = exportToJSON(data);
    downloadFile(json, getExportFilename('backup') + '.json', 'application/json');
  };

  const handleImportJSON = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = importFromJSON(reader.result as string);
        saveAppData(data);
        window.location.reload();
      } catch (err) {
        alert('Invalid JSON file');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure? This will delete all expenses and budgets.')) {
      saveAppData({ expenses: [], budgets: {}, settings });
      window.location.reload();
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/30"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-gray-200 bg-white shadow-xl dark:border-gray-700 dark:bg-gray-900">
        <div className="sticky top-0 flex items-center justify-between border-b border-gray-200 bg-white px-6 py-4 dark:border-gray-700 dark:bg-gray-900">
          <h1 className="text-lg font-semibold text-gray-900 dark:text-white">Settings</h1>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="flex-1 space-y-6 p-6">
          <section className="rounded-xl border border-gray-200 bg-gray-50/50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-white">Display</h2>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-sm text-gray-600 dark:text-white">
                  Base currency
                </label>
                <CurrencySelector />
              </div>
              <div>
                <label className="mb-1 block text-sm text-gray-600 dark:text-white">Theme</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateSettings({ theme: 'light' })}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      settings.theme === 'light'
                        ? 'bg-accent text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600'
                    }`}
                  >
                    Light
                  </button>
                  <button
                    onClick={() => updateSettings({ theme: 'dark' })}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      settings.theme === 'dark'
                        ? 'bg-accent text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600'
                    }`}
                  >
                    Dark
                  </button>
                  <button
                    onClick={() => updateSettings({ theme: 'system' })}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      settings.theme === 'system'
                        ? 'bg-accent text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600'
                    }`}
                  >
                    System
                  </button>
                </div>
                <p className="mt-1.5 text-xs text-gray-500 dark:text-white">
                  {settings.theme === 'system'
                    ? 'Follows your Mac system appearance'
                    : settings.theme === 'dark'
                      ? 'Always use dark mode'
                      : 'Always use light mode'}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-gray-50/50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-white">Budget</h2>
            <div>
              <label className="mb-1 block text-sm text-gray-600 dark:text-white">
                Default monthly budget (CNY)
              </label>
              <input
                type="number"
                value={settings.defaultMonthlyBudget}
                onChange={(e) =>
                  updateSettings({
                    defaultMonthlyBudget: Math.max(0, parseFloat(e.target.value) || 0),
                  })
                }
                className="w-full rounded-xl border border-gray-300 px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-gray-50/50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-white">
              Student profile
            </h2>
            <div className="space-y-3">
              <div>
                <label className="mb-1 block text-sm text-gray-600 dark:text-white">Name</label>
                <input
                  type="text"
                  value={settings.name}
                  onChange={(e) => updateSettings({ name: e.target.value })}
                  placeholder="Budi"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-gray-600 dark:text-white">
                  University
                </label>
                <input
                  type="text"
                  value={settings.university}
                  onChange={(e) => updateSettings({ university: e.target.value })}
                  placeholder="Tsinghua University"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm text-gray-600 dark:text-white">
                  Home country
                </label>
                <div className="flex flex-wrap gap-2">
                  {COUNTRY_FLAGS.map((flag) => (
                    <button
                      key={flag}
                      onClick={() => updateSettings({ home_country: flag })}
                      className={`rounded-lg p-2 text-2xl ${
                        settings.home_country === flag
                          ? 'ring-2 ring-accent'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      {flag}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-gray-50/50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-white">Tools</h2>
            <div className="space-y-2">
              <button
                onClick={() => setRemittanceOpen(true)}
                className="w-full rounded-xl border border-gray-300 py-3 font-medium text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
              >
                Remittance calculator
              </button>
              <button
                onClick={() => setBillSplitterOpen(true)}
                className="w-full rounded-xl border border-gray-300 py-3 font-medium text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
              >
                Bill splitter
              </button>
              <button
                onClick={() => setSummaryOpen(true)}
                className="w-full rounded-xl border border-gray-300 py-3 font-medium text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
              >
                Monthly summary card
              </button>
            </div>
          </section>

          <section className="rounded-xl border border-gray-200 bg-gray-50/50 p-4 dark:border-gray-700 dark:bg-gray-800/50">
            <h2 className="mb-3 font-semibold text-gray-900 dark:text-white">Data management</h2>
            <div className="space-y-2">
              <button
                onClick={handleExportJSON}
                className="w-full rounded-xl border border-gray-300 py-3 font-medium text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
              >
                Export JSON backup
              </button>
              <button
                onClick={handleImportJSON}
                className="w-full rounded-xl border border-gray-300 py-3 font-medium text-gray-900 hover:bg-gray-50 dark:border-gray-600 dark:text-white dark:hover:bg-gray-700"
              >
                Import JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                onClick={handleClearData}
                className="w-full rounded-xl border border-red-300 py-3 font-medium text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400 dark:hover:bg-red-900/20"
              >
                Clear all data
              </button>
            </div>
          </section>
        </div>
      </div>

      <RemittanceCalculator isOpen={remittanceOpen} onClose={() => setRemittanceOpen(false)} />
      <BillSplitter isOpen={billSplitterOpen} onClose={() => setBillSplitterOpen(false)} />
      <MonthlySummaryCard isOpen={summaryOpen} onClose={() => setSummaryOpen(false)} />
    </>
  );
}
