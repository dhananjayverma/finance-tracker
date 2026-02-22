export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  description: string;
  date: string;
}

export interface BalanceSummary {
  totalIncome: number;
  totalExpense: number;
  netBalance: number;
}

export interface CategoryTotal {
  category: string;
  total: number;
  color: string;
}

export interface FilterOptions {
  startDate: string | null;
  endDate: string | null;
  category: string | null;
  type: TransactionType | 'all';
  searchTerm: string;
}

export type Period = 'week' | 'month' | 'year' | 'all';