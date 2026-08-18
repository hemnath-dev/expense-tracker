import { useLocalStorage } from './useLocalStorage';
import type { Settings } from '../types';

const defaultSettings: Settings = {
  language: 'en',
  monthlyBudget: 50000,
  currencySymbol: '₹',
};

export function useSettings() {
  return useLocalStorage<Settings>('expense-tracker-settings', defaultSettings);
}
