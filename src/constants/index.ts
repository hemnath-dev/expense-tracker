import {
  ShoppingCart,
  Home,
  Zap,
  Droplet,
  Fuel,
  Stethoscope,
  GraduationCap,
  Wifi,
  Bus,
  Utensils,
  BaggageClaim,
  MoreHorizontal,
  Banknote,
  CreditCard,
  Smartphone,
  Landmark
} from 'lucide-react';
import type { CategoryId, PaymentMethodId } from '../types';

export const CATEGORIES: { id: CategoryId; icon: any; color: string }[] = [
  { id: 'groceries', icon: ShoppingCart, color: 'bg-emerald-100 text-emerald-600' },
  { id: 'household', icon: Home, color: 'bg-orange-100 text-orange-600' },
  { id: 'electricity', icon: Zap, color: 'bg-yellow-100 text-yellow-600' },
  { id: 'water', icon: Droplet, color: 'bg-blue-100 text-blue-600' },
  { id: 'fuel', icon: Fuel, color: 'bg-slate-100 text-slate-600' },
  { id: 'medical', icon: Stethoscope, color: 'bg-red-100 text-red-600' },
  { id: 'education', icon: GraduationCap, color: 'bg-purple-100 text-purple-600' },
  { id: 'mobile_internet', icon: Wifi, color: 'bg-cyan-100 text-cyan-600' },
  { id: 'transport', icon: Bus, color: 'bg-indigo-100 text-indigo-600' },
  { id: 'food', icon: Utensils, color: 'bg-rose-100 text-rose-600' },
  { id: 'shopping', icon: BaggageClaim, color: 'bg-pink-100 text-pink-600' },
  { id: 'other', icon: MoreHorizontal, color: 'bg-gray-100 text-gray-600' },
];

export const PAYMENT_METHODS: { id: PaymentMethodId; icon: any }[] = [
  { id: 'cash', icon: Banknote },
  { id: 'upi', icon: Smartphone },
  { id: 'debit_card', icon: CreditCard },
  { id: 'credit_card', icon: CreditCard },
  { id: 'bank_transfer', icon: Landmark },
];
