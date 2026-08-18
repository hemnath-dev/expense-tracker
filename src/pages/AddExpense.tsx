import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useExpenses } from '../hooks/useExpenses';
import { useSettings } from '../hooks/useSettings';
import { CATEGORIES, PAYMENT_METHODS } from '../constants';
import type { CategoryId, PaymentMethodId } from '../types';
import { Button } from '../components/ui/Button';

export function AddExpense() {
  const { t } = useTranslation('common');
  const navigate = useNavigate();
  const { addExpense } = useExpenses();
  const [settings] = useSettings();

  const [amount, setAmount] = useState('');
  const [categoryId, setCategoryId] = useState<CategoryId | ''>('');
  const [paymentMethodId, setPaymentMethodId] = useState<PaymentMethodId>('cash');
  const [note, setNote] = useState('');

  const handleSave = () => {
    if (!amount || !categoryId) return;
    
    addExpense({
      amount: parseFloat(amount),
      categoryId: categoryId as CategoryId,
      paymentMethodId,
      note,
      date: Date.now(),
    });

    navigate('/expenses');
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-300">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-800">{t('expense.add')}</h2>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t('expense.amount')}</label>
        <div className="relative">
          <span className="absolute left-5 top-1/2 -translate-y-1/2 text-3xl font-bold text-gray-400">
            {settings.currencySymbol}
          </span>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full text-5xl font-bold bg-white border-2 border-gray-100 shadow-sm rounded-2xl py-4 pl-14 pr-4 focus:outline-none focus:border-blue-500 transition-colors"
            placeholder="0"
            autoFocus
          />
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t('expense.category')}</label>
        <div className="grid grid-cols-4 gap-3">
          {CATEGORIES.map((cat) => {
            const isSelected = categoryId === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setCategoryId(cat.id)}
                className={`flex flex-col items-center justify-start py-3 px-1 rounded-2xl border-2 transition-all active:scale-95 h-24 ${
                  isSelected 
                    ? 'border-blue-500 bg-blue-50 shadow-sm' 
                    : 'border-transparent bg-white shadow-sm hover:border-gray-200'
                }`}
              >
                <div className={`p-2.5 rounded-full mb-2 ${isSelected ? 'bg-blue-100 text-blue-600' : cat.color}`}>
                  <cat.icon className="w-6 h-6" />
                </div>
                <span className={`text-[10px] font-semibold text-center leading-tight px-1 ${isSelected ? 'text-blue-700' : 'text-gray-600'}`}>
                  {t(`categories.${cat.id}`)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t('expense.paymentMethod')}</label>
        <div className="flex flex-wrap gap-2">
          {PAYMENT_METHODS.map((pm) => {
            const isSelected = paymentMethodId === pm.id;
            return (
              <button
                key={pm.id}
                onClick={() => setPaymentMethodId(pm.id)}
                className={`flex items-center px-4 py-2 rounded-xl text-sm font-semibold transition-colors border-2 active:scale-95 ${
                  isSelected
                    ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
                    : 'border-transparent bg-white text-gray-600 shadow-sm hover:border-gray-200'
                }`}
              >
                <pm.icon className="w-4 h-4 mr-2" />
                {t(`paymentMethods.${pm.id}`)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold text-gray-500 uppercase tracking-wide">{t('expense.note')}</label>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full text-base bg-white border-2 border-gray-100 shadow-sm rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 transition-colors"
          placeholder={t('expense.note')}
        />
      </div>

      <Button 
        className="w-full h-14 text-lg font-bold shadow-lg shadow-blue-200 mt-8"
        onClick={handleSave}
        disabled={!amount || !categoryId}
      >
        {t('expense.save')}
      </Button>
    </div>
  );
}
