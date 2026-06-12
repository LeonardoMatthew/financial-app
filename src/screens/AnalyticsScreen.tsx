import { useExpenses } from '../hooks/useExpenses';
import { useBudget } from '../hooks/useBudget';
import { useCurrency } from '../hooks/useCurrency';
import { useSettings } from '../hooks/useSettings';
import { getLast14Days, getLast6Months } from '../utils/dateHelpers';
import { CATEGORIES } from '../utils/categories';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, LineChart, Line, Tooltip } from 'recharts';
import { format } from 'date-fns';
export function AnalyticsScreen() {
  const { getExpensesByMonth, expenses } = useExpenses();
  const { currentMonthKey } = useBudget();
  const { formatAmount } = useCurrency();
  const { settings } = useSettings();
  const isDark = settings.theme === 'dark' || (settings.theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const chartColor = isDark ? '#9CA3AF' : '#374151';

  const monthExpenses = getExpensesByMonth(currentMonthKey);
  const totalThisMonth = monthExpenses.reduce((s, e) => s + e.amount_cny, 0);

  const lastMonthKey = format(
    new Date(new Date().getFullYear(), new Date().getMonth() - 1, 1),
    'yyyy-MM'
  );
  const lastMonthExpenses = getExpensesByMonth(lastMonthKey);

  const categoryData = CATEGORIES.map((cat) => {
    const spent = monthExpenses
      .filter((e) => e.category === cat.id)
      .reduce((s, e) => s + e.amount_cny, 0);
    return { name: cat.label, value: spent, color: cat.color };
  }).filter((d) => d.value > 0);

  const last14Days = getLast14Days();
  const dailyData = last14Days.map((dateStr) => {
    const dayTotal = expenses
      .filter((e) => e.date === dateStr)
      .reduce((s, e) => s + e.amount_cny, 0);
    return {
      date: format(new Date(dateStr), 'MM/dd'),
      amount: dayTotal,
    };
  });

  const last6Months = getLast6Months();
  const monthlyData = last6Months.map((monthKey) => {
    const monthTotal = getExpensesByMonth(monthKey).reduce((s, e) => s + e.amount_cny, 0);
    return {
      month: format(new Date(monthKey + '-01'), 'MMM yy'),
      amount: monthTotal,
    };
  });

  const categoryBreakdown = CATEGORIES.map((cat) => {
    const thisSpent = monthExpenses
      .filter((e) => e.category === cat.id)
      .reduce((s, e) => s + e.amount_cny, 0);
    const lastSpent = lastMonthExpenses
      .filter((e) => e.category === cat.id)
      .reduce((s, e) => s + e.amount_cny, 0);
    const pct = totalThisMonth > 0 ? (thisSpent / totalThisMonth) * 100 : 0;
    const vsLast = lastSpent > 0 ? ((thisSpent - lastSpent) / lastSpent) * 100 : 0;
    return { category: cat, thisSpent, pct, vsLast };
  }).filter((r) => r.thisSpent > 0);

  return (
    <div className="bg-gray-50 p-6 dark:bg-gray-900">
      <div className="mx-auto max-w-6xl space-y-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Spending by category
        </h2>
        {categoryData.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-2">
          <div className="h-72 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip formatter={(v) => (typeof v === 'number' ? formatAmount(v) : '')} contentStyle={{ backgroundColor: isDark ? '#1F2937' : '#fff', border: 'none', borderRadius: 8, color: chartColor }} labelStyle={{ color: chartColor }} itemStyle={{ color: chartColor }} />
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={2}
                  dataKey="value"
                  nameKey="name"
                >
                  {categoryData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="h-72 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={dailyData}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: chartColor }} stroke={chartColor} />
              <YAxis tick={{ fontSize: 10, fill: chartColor }} stroke={chartColor} tickFormatter={(v) => `¥${v}`} />
              <Bar dataKey="amount" fill="#4F46E5" radius={[4, 4, 0, 0]} />
              <Tooltip formatter={(v) => (typeof v === 'number' ? formatAmount(v) : '')} contentStyle={{ backgroundColor: isDark ? '#1F2937' : '#fff', border: 'none', borderRadius: 8, color: chartColor }} labelStyle={{ color: chartColor }} itemStyle={{ color: chartColor }} />
            </BarChart>
          </ResponsiveContainer>
          </div>
          </div>
        ) : (
          <div className="rounded-xl bg-white p-8 text-center dark:bg-gray-800">
            <p className="text-gray-500 dark:text-white">No spending data this month</p>
          </div>
        )}

        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Monthly trend (6 months)
        </h2>
        <div className="h-56 rounded-xl bg-white p-5 shadow-sm dark:bg-gray-800">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={monthlyData}>
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: chartColor }} stroke={chartColor} />
              <YAxis tick={{ fontSize: 10, fill: chartColor }} stroke={chartColor} tickFormatter={(v) => `¥${v}`} />
              <Line type="monotone" dataKey="amount" stroke="#4F46E5" strokeWidth={2} />
              <Tooltip formatter={(v) => (typeof v === 'number' ? formatAmount(v) : '')} contentStyle={{ backgroundColor: isDark ? '#1F2937' : '#fff', border: 'none', borderRadius: 8, color: chartColor }} labelStyle={{ color: chartColor }} itemStyle={{ color: chartColor }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          Category breakdown
        </h2>
        <div className="overflow-hidden rounded-xl bg-white shadow-sm dark:bg-gray-800">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-700">
                <th className="px-4 py-3 text-left font-medium text-gray-700 dark:text-white">
                  Category
                </th>
                <th className="px-4 py-3 text-right font-medium text-gray-700 dark:text-white">
                  Amount
                </th>
                <th className="px-4 py-3 text-right font-medium text-gray-700 dark:text-white">
                  %
                </th>
                <th className="px-4 py-3 text-right font-medium text-gray-700 dark:text-white">
                  vs last month
                </th>
              </tr>
            </thead>
            <tbody>
              {categoryBreakdown.map((row) => (
                <tr
                  key={row.category.id}
                  className="border-b border-gray-100 dark:border-gray-700"
                >
                  <td className="px-4 py-3 text-gray-900 dark:text-white">
                    <span className="mr-2">{row.category.emoji}</span>
                    {row.category.label}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-gray-900 dark:text-white">
                    {formatAmount(row.thisSpent)}
                  </td>
                  <td className="px-4 py-3 text-right text-gray-900 dark:text-white">{row.pct.toFixed(1)}%</td>
                  <td
                    className={`px-4 py-3 text-right text-gray-900 dark:text-white ${
                      row.vsLast > 0 ? '!text-red-400' : row.vsLast < 0 ? '!text-green-400' : ''
                    }`}
                  >
                    {row.vsLast > 0 ? '+' : ''}
                    {row.vsLast.toFixed(0)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {categoryBreakdown.length === 0 && (
            <div className="py-8 text-center text-gray-500 dark:text-white">
              No spending data this month
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
