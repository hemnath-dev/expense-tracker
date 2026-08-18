import { useTranslation } from 'react-i18next';
import { useSettings } from '../hooks/useSettings';
import { useExpenses } from '../hooks/useExpenses';
import { Card, CardContent } from '../components/ui/Card';

export function Dashboard() {
  const { t, i18n } = useTranslation('common');
  const [settings] = useSettings();
  const { getExpensesByMonth, getExpensesByDay } = useExpenses();

  const now = new Date();
  const thisMonthExpenses = getExpensesByMonth(now);
  const todayExpenses = getExpensesByDay(now);

  const totalSpent = thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const todaySpent = todayExpenses.reduce((sum, e) => sum + e.amount, 0);
  const remainingBudget = settings.monthlyBudget - totalSpent;

  const formatCurrency = (amount: number) => {
    return `${settings.currencySymbol}${amount.toLocaleString('en-IN')}`;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="text-center pt-2 pb-4">
        <h2 className="text-2xl font-bold text-gray-800 capitalize">
          {now.toLocaleDateString(i18n.language, { month: 'long', year: 'numeric' })}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-blue-50 border-blue-100 col-span-2 shadow-sm">
          <CardContent className="p-6 flex flex-col justify-center items-center text-center">
            <p className="text-sm font-semibold text-blue-600 mb-1 tracking-wide uppercase">{t('dashboard.totalSpent')}</p>
            <p className="text-4xl font-bold text-blue-950">{formatCurrency(totalSpent)}</p>
          </CardContent>
        </Card>
        
        <Card className="bg-orange-50 border-orange-100 col-span-2 shadow-sm">
          <CardContent className="p-5 flex flex-col justify-center items-center text-center">
            <p className="text-sm font-semibold text-orange-600 mb-1 tracking-wide uppercase">{t('dashboard.todaySpending')}</p>
            <p className="text-3xl font-bold text-orange-950">{formatCurrency(todaySpent)}</p>
          </CardContent>
        </Card>

        <Card className="bg-white border-gray-200">
          <CardContent className="p-4 flex flex-col justify-center items-center text-center">
            <p className="text-xs font-semibold text-gray-500 mb-1 uppercase">{t('dashboard.monthlyBudget')}</p>
            <p className="text-lg font-bold text-gray-900">{formatCurrency(settings.monthlyBudget)}</p>
          </CardContent>
        </Card>

        <Card className={remainingBudget < 0 ? "bg-red-50 border-red-100" : "bg-emerald-50 border-emerald-100"}>
          <CardContent className="p-4 flex flex-col justify-center items-center text-center">
            <p className={`text-xs font-semibold mb-1 uppercase ${remainingBudget < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
              {t('dashboard.remainingBudget')}
            </p>
            <p className={`text-lg font-bold ${remainingBudget < 0 ? 'text-red-900' : 'text-emerald-900'}`}>
              {formatCurrency(remainingBudget)}
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
