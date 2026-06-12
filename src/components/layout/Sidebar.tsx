export type TabId = 'home' | 'analytics' | 'budget' | 'history';

interface SidebarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'analytics', label: 'Analytics', icon: '📊' },
  { id: 'budget', label: 'Budget', icon: '💰' },
  { id: 'history', label: 'History', icon: '📜' },
];

export function Sidebar({ activeTab, onTabChange }: SidebarProps) {
  return (
    <aside className="flex w-56 flex-col border-r border-gray-200 bg-gray-50/80 dark:border-gray-700 dark:bg-gray-900/80">
      <div className="flex flex-1 flex-col gap-1 p-3">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'bg-accent/10 text-accent dark:bg-accent/20'
                : 'text-gray-600 hover:bg-gray-200/80 hover:text-gray-900 dark:text-white dark:hover:bg-gray-700/80 dark:hover:text-white'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </aside>
  );
}
