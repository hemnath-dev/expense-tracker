import { useLocalStorage } from './useLocalStorage';
import type { Expense } from '../types';
import { isSameMonth, isSameDay } from 'date-fns';

export function useExpenses() {
  const [expenses, setExpenses] = useLocalStorage<Expense[]>('expense-tracker-data', []);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense = {
      ...expense,
      id: crypto.randomUUID(),
    };
    setExpenses((prev) => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses((prev) => prev.filter(e => e.id !== id));
  };

  const getExpensesByMonth = (date: Date) => {
    return expenses.filter(e => isSameMonth(new Date(e.date), date));
  };

  const getExpensesByDay = (date: Date) => {
    return expenses.filter(e => isSameDay(new Date(e.date), date));
  };

  return {
    expenses,
    addExpense,
    deleteExpense,
    getExpensesByMonth,
    getExpensesByDay,
    setExpenses
  };
}
