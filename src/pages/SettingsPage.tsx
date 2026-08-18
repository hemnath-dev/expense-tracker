import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSettings } from '../hooks/useSettings';
import { useExpenses } from '../hooks/useExpenses';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { Download, Upload, Trash2 } from 'lucide-react';

export function SettingsPage() {
  const { t } = useTranslation('common');
  const [settings, setSettings] = useSettings();
  const { expenses, setExpenses } = useExpenses();
  const [budget, setBudget] = useState(settings.monthlyBudget.toString());

  const handleSaveBudget = () => {
    const num = parseFloat(budget);
    if (!isNaN(num) && num > 0) {
      setSettings((prev) => ({ ...prev, monthlyBudget: num }));
      alert(t('settings.success'));
    }
  };

  const handleExport = () => {
    const data = JSON.stringify({ settings, expenses }, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `expense-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target?.result as string);
          if (data.expenses && Array.isArray(data.expenses)) {
            if (confirm('This will replace all your current data. Are you sure?')) {
              setExpenses(data.expenses);
              if (data.settings) setSettings(data.settings);
              alert('Data imported successfully!');
            }
          }
        } catch (err) {
          alert('Invalid backup file.');
        }
      };
      reader.readAsText(file);
    }
    // reset input
    e.target.value = '';
  };

  const handleClearData = () => {
    if (confirm('Are you SURE you want to delete all expenses? This cannot be undone!')) {
      setExpenses([]);
      alert('All expenses deleted.');
    }
  };

  return (
    <div className="space-y-6 pb-8 animate-in fade-in duration-300">
      <div className="text-center pt-2 pb-2">
        <h2 className="text-2xl font-bold text-gray-800">{t('navigation.settings')}</h2>
      </div>

      <Card className="shadow-sm">
        <CardContent className="p-6 space-y-6">
          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wide">
              {t('settings.language')}
            </label>
            <div className="flex bg-gray-50 p-2 rounded-xl border border-gray-100">
               <LanguageSwitcher className="w-full justify-between px-2 bg-transparent border-none" />
            </div>
          </div>

          <div className="space-y-3">
            <label className="text-sm font-bold text-gray-400 uppercase tracking-wide">
              {t('settings.monthlyBudget')}
            </label>
            <div className="flex space-x-2">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold">
                  {settings.currencySymbol}
                </span>
                <input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 font-bold text-gray-900 transition-colors"
                />
              </div>
              <Button onClick={handleSaveBudget} className="px-6 shadow-sm font-bold bg-blue-600 hover:bg-blue-700">
                Save
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="shadow-sm">
        <CardContent className="p-6 space-y-4">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide mb-4">Data Management</h3>
          
          <Button variant="secondary" className="w-full justify-start font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200" onClick={handleExport}>
            <Download className="w-5 h-5 mr-3 text-gray-500" />
            Export Backup (JSON)
          </Button>

          <div className="relative">
            <Button variant="secondary" className="w-full justify-start font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 border border-gray-200 pointer-events-none">
              <Upload className="w-5 h-5 mr-3 text-gray-500" />
              Import Backup
            </Button>
            <input 
              type="file" 
              accept=".json"
              onChange={handleImport}
              className="absolute inset-0 opacity-0 cursor-pointer" 
            />
          </div>

          <div className="pt-4 mt-4 border-t border-gray-100">
            <Button variant="danger" className="w-full font-bold shadow-sm" onClick={handleClearData}>
              <Trash2 className="w-5 h-5 mr-2" />
              Clear All Data
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
