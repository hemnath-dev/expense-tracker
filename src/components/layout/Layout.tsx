import { Outlet } from 'react-router-dom';
import { BottomNav } from './BottomNav';
import { LanguageSwitcher } from '../LanguageSwitcher';

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-gray-100 shadow-sm">
        <div className="flex items-center justify-between h-14 px-4 max-w-md mx-auto">
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Expense Tracker</h1>
          <LanguageSwitcher />
        </div>
      </header>
      <main className="max-w-md mx-auto p-4">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  );
}
