import React from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { Languages } from 'lucide-react';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { i18n } = useTranslation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newLang = e.target.value;
    i18n.changeLanguage(newLang);
    localStorage.setItem('expense-tracker-lang', newLang);
  };

  return (
    <div className={cn("flex items-center space-x-2 bg-gray-100/80 px-3 py-1.5 rounded-full", className)}>
      <Languages className="w-4 h-4 text-gray-600" />
      <select
        value={i18n.language}
        onChange={handleLanguageChange}
        className="bg-transparent border-none text-sm font-medium focus:ring-0 cursor-pointer outline-none text-gray-700"
      >
        <option value="en">English</option>
        <option value="ta">தமிழ்</option>
        <option value="hi">हिन्दी</option>
      </select>
    </div>
  );
}
