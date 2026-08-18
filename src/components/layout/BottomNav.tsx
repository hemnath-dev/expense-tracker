import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Home, PlusCircle, List, PieChart, Settings as SettingsIcon } from 'lucide-react';

export function BottomNav() {
  const { t } = useTranslation('common');

  const navItems = [
    { to: '/', icon: Home, label: t('navigation.home') },
    { to: '/expenses', icon: List, label: t('navigation.expenses') },
    { to: '/add', icon: PlusCircle, label: t('navigation.add'), primary: true },
    { to: '/reports', icon: PieChart, label: t('navigation.reports') },
    { to: '/settings', icon: SettingsIcon, label: t('navigation.settings') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto px-2 pb-safe">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
                isActive ? 'text-blue-600' : 'text-gray-500 hover:text-gray-900'
              }`
            }
          >
            {item.primary ? (
              <div className="bg-blue-600 text-white rounded-full p-3.5 -mt-8 shadow-lg shadow-blue-200 active:scale-95 transition-transform">
                <item.icon className="w-7 h-7" />
              </div>
            ) : (
              <>
                <item.icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
