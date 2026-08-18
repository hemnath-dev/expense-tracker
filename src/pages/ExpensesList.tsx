import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useExpenses } from '../hooks/useExpenses';
import { useSettings } from '../hooks/useSettings';
import { CATEGORIES } from '../constants';
import { Card, CardContent } from '../components/ui/Card';
import { Search, Trash2 } from 'lucide-react';

export function ExpensesList() {
  const { t, i18n } = useTranslation('common');
  const { expenses, deleteExpense } = useExpenses();
  const [settings] = useSettings();
  const [search, setSearch] = useState('');

  const formatCurrency = (amount: number) => {
    return `${settings.currencySymbol}${amount.toLocaleString('en-IN')}`;
  };

  const filteredExpenses = expenses.filter(e => {
    if (search) {
      const catName = t(`categories.${e.categoryId}`).toLowerCase();
      const note = (e.note || '').toLowerCase();
      const q = search.toLowerCase();
      return catName.includes(q) || note.includes(q);
    }
    return true;
  });

  // Group by date
  const grouped = filteredExpenses.reduce((acc, expense) => {
    const date = new Date(expense.date).toLocaleDateString(i18n.language, {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
    if (!acc[date]) acc[date] = [];
    acc[date].push(expense);
    return acc;
  }, {} as Record<string, typeof expenses>);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center pt-2 pb-2">
        <h2 className="text-2xl font-bold text-gray-800">{t('dashboard.title')}</h2>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-100 rounded-xl focus:outline-none focus:border-blue-500 shadow-sm transition-colors text-base"
        />
      </div>

      {Object.keys(grouped).length === 0 ? (
        <div className="text-center py-10 text-gray-500 bg-white rounded-2xl border-2 border-dashed border-gray-200">
          {t('common.noExpenses')}
        </div>
      ) : (
        Object.entries(grouped).map(([date, dayExpenses]) => (
          <div key={date} className="space-y-3">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide px-1">
              {date}
            </h3>
            <div className="space-y-2">
              {dayExpenses.map((expense) => {
                const category = CATEGORIES.find(c => c.id === expense.categoryId);
                const Icon = category?.icon;
                
                return (
                  <Card key={expense.id} className="overflow-hidden border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex items-center">
                      <div className={`p-3 rounded-full mr-4 ${category?.color || 'bg-gray-100 text-gray-600'}`}>
                        {Icon && <Icon className="w-5 h-5" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-900 truncate text-base">
                          {t(`categories.${expense.categoryId}`)}
                        </p>
                        <p className="text-xs text-gray-500 flex flex-col mt-0.5">
                          {expense.note && <span className="truncate font-medium">{expense.note}</span>}
                          <span>
                            {new Date(expense.date).toLocaleTimeString(i18n.language, { hour: '2-digit', minute: '2-digit' })}
                            {' • '}
                            {t(`paymentMethods.${expense.paymentMethodId}`)}
                          </span>
                        </p>
                      </div>
                      <div className="text-right ml-4 flex flex-col items-end">
                        <p className="font-bold text-gray-900 mb-1 text-lg">
                          {formatCurrency(expense.amount)}
                        </p>
                        <button 
                          onClick={() => {
                            if (confirm(t('common.delete') + '?')) {
                              deleteExpense(expense.id);
                            }
                          }}
                          className="text-red-400 hover:text-red-600 p-1.5 rounded-full hover:bg-red-50 transition-colors active:scale-95"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        ))
      )}
    </div>
  );
}
