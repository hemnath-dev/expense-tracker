import { useTranslation } from 'react-i18next';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { useExpenses } from '../hooks/useExpenses';
import { useSettings } from '../hooks/useSettings';
import { CATEGORIES } from '../constants';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { format, subDays } from 'date-fns';

export function Reports() {
  const { t } = useTranslation('common');
  const { getExpensesByMonth } = useExpenses();
  const [settings] = useSettings();
  const now = new Date();
  const monthExpenses = getExpensesByMonth(now);

  const formatCurrency = (amount: number) => {
    return `${settings.currencySymbol}${amount.toLocaleString('en-IN')}`;
  };

  // Data for Pie Chart
  const categoryData = CATEGORIES.map(cat => {
    const total = monthExpenses
      .filter(e => e.categoryId === cat.id)
      .reduce((sum, e) => sum + e.amount, 0);
    return {
      name: t(`categories.${cat.id}`),
      value: total,
      color: cat.id === 'groceries' ? '#10b981' : 
             cat.id === 'household' ? '#f97316' :
             cat.id === 'electricity' ? '#eab308' :
             cat.id === 'water' ? '#3b82f6' :
             cat.id === 'fuel' ? '#64748b' :
             cat.id === 'medical' ? '#ef4444' :
             cat.id === 'education' ? '#a855f7' :
             cat.id === 'mobile_internet' ? '#06b6d4' :
             cat.id === 'transport' ? '#6366f1' :
             cat.id === 'food' ? '#f43f5e' :
             cat.id === 'shopping' ? '#ec4899' : '#9ca3af'
    };
  }).filter(d => d.value > 0).sort((a, b) => b.value - a.value);

  // Data for Bar Chart (Last 7 days)
  const last7Days = Array.from({ length: 7 }).map((_, i) => {
    const date = subDays(now, 6 - i);
    const dateStr = format(date, 'yyyy-MM-dd');
    const dayTotal = monthExpenses
      .filter(e => format(new Date(e.date), 'yyyy-MM-dd') === dateStr)
      .reduce((sum, e) => sum + e.amount, 0);
    return {
      name: format(date, 'dd MMM'),
      total: dayTotal
    };
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center pt-2 pb-2">
        <h2 className="text-2xl font-bold text-gray-800">{t('navigation.reports')}</h2>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-bold text-gray-400 uppercase tracking-wide">
            {t('reports.spendingByCategory')}
          </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-center h-64">
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value: any) => formatCurrency(value as number)}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-400 font-medium">
              {t('common.noExpenses')}
            </div>
          )}
        </CardContent>
        {categoryData.length > 0 && (
          <div className="px-6 pb-6 pt-0 space-y-3">
            {categoryData.map((data, i) => (
              <div key={i} className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <div className="w-3 h-3 rounded-full mr-3" style={{ backgroundColor: data.color }} />
                  <span className="font-semibold text-gray-700">{data.name}</span>
                </div>
                <span className="font-bold text-gray-900">{formatCurrency(data.value)}</span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-sm font-bold text-gray-400 uppercase tracking-wide">
            {t('reports.dailyTrend')}
          </CardTitle>
        </CardHeader>
        <CardContent className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={last7Days}>
              <XAxis dataKey="name" fontSize={11} tickLine={false} axisLine={false} tick={{fill: '#9ca3af'}} />
              <Tooltip 
                formatter={(value: any) => formatCurrency(value as number)}
                cursor={{ fill: '#f3f4f6' }}
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Bar dataKey="total" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
