import { useState } from 'react';
import { AppDataProvider, useAppData } from './context/AppDataContext';
import { TopBar } from './components/layout/TopBar';
import { Sidebar, type TabId } from './components/layout/Sidebar';
import { DashboardScreen } from './screens/DashboardScreen';
import { AnalyticsScreen } from './screens/AnalyticsScreen';
import { BudgetScreen } from './screens/BudgetScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { SettingsScreen } from './screens/SettingsScreen';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [meituanQuickLog, setMeituanQuickLog] = useState(false);
  const { importedFromFile, dismissImportBanner } = useAppData();

  const handleMeituanQuickLog = () => {
    setMeituanQuickLog(true);
    setActiveTab('home');
  };

  const handleMeituanQuickLogHandled = () => setMeituanQuickLog(false);

  const isElectron = !!(window as unknown as { electronAPI?: unknown }).electronAPI;

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-gray-50 dark:bg-gray-900">
      {isElectron && (
        <div
          className="flex h-10 shrink-0 items-center border-b border-gray-200 bg-white pl-[72px] dark:border-gray-700 dark:bg-gray-900"
          style={{ WebkitAppRegion: 'drag' } as React.CSSProperties}
        />
      )}
      <div className="flex flex-1 min-h-0">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="flex flex-1 flex-col min-w-0">
        {importedFromFile && (
          <div className="flex items-center justify-between bg-green-100 px-4 py-2 text-sm text-green-800 dark:bg-green-900/30 dark:text-green-200">
            <span>Data imported from your backup file.</span>
            <button onClick={dismissImportBanner} className="font-medium hover:underline">
              Dismiss
            </button>
          </div>
        )}
        <TopBar
          onSettingsClick={() => setSettingsOpen(true)}
          onMeituanQuickLog={handleMeituanQuickLog}
        />

        <main className="flex-1 overflow-y-auto">
          {activeTab === 'home' && (
            <DashboardScreen
              onViewHistory={() => setActiveTab('history')}
              meituanQuickLogRequested={meituanQuickLog}
              onMeituanQuickLogHandled={handleMeituanQuickLogHandled}
            />
          )}
          {activeTab === 'analytics' && <AnalyticsScreen />}
          {activeTab === 'budget' && <BudgetScreen />}
          {activeTab === 'history' && <HistoryScreen />}
        </main>
        </div>
      </div>

      {settingsOpen && <SettingsScreen onClose={() => setSettingsOpen(false)} />}
    </div>
  );
}

function App() {
  return (
    <AppDataProvider>
      <div className="h-screen w-screen overflow-hidden bg-white dark:bg-gray-900">
        <AppContent />
      </div>
    </AppDataProvider>
  );
}

export default App;
