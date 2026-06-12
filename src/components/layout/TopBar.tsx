import { CurrencySelector } from '../shared/CurrencySelector';

interface TopBarProps {
  onSettingsClick: () => void;
  onMeituanQuickLog?: () => void;
}

export function TopBar({ onSettingsClick, onMeituanQuickLog }: TopBarProps) {
  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-6 dark:border-gray-700 dark:bg-gray-900">
      <div className="flex items-center gap-4">
        <h1 className="text-base font-semibold text-gray-900 dark:text-white">
          Finance Tracker
        </h1>
        <span className="text-xs text-gray-500 dark:text-white">
          Live rates are approximate
        </span>
      </div>
      <div className="flex items-center gap-3">
        {onMeituanQuickLog && (
          <button
            onClick={onMeituanQuickLog}
            className="rounded-lg px-3 py-1.5 text-sm font-medium transition-opacity hover:opacity-90"
            style={{ backgroundColor: '#F5A623', color: 'white' }}
            title="Quick log Meituan"
          >
            📦 Meituan
          </button>
        )}
        <CurrencySelector />
        <button
          onClick={onSettingsClick}
          className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-700 dark:hover:text-white"
          aria-label="Settings"
        >
          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
