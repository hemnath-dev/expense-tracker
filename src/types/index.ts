export type CategoryId = 
  | 'groceries' | 'household' | 'electricity' | 'water' | 'fuel' 
  | 'medical' | 'education' | 'mobile_internet' | 'transport' 
  | 'food' | 'shopping' | 'other';

export type PaymentMethodId = 
  | 'cash' | 'upi' | 'debit_card' | 'credit_card' | 'bank_transfer';

export interface Expense {
  id: string;
  amount: number;
  categoryId: CategoryId;
  date: number; // timestamp
  note?: string;
  paymentMethodId: PaymentMethodId;
}

export interface Settings {
  language: string;
  monthlyBudget: number;
  currencySymbol: string;
}
