import React, { createContext, useContext, ReactNode, useState, useEffect, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { Transaction, TransactionType, BalanceSummary, FilterOptions, Period } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { DEFAULT_INCOME_CATEGORIES, DEFAULT_EXPENSE_CATEGORIES } from '../utils/categories';
import { addDays, subDays, startOfWeek, endOfWeek, startOfMonth, endOfMonth, startOfYear, endOfYear, isBefore, isAfter, parseISO } from 'date-fns';

interface TransactionContextType {
  transactions: Transaction[];
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  filteredTransactions: Transaction[];
  balanceSummary: BalanceSummary;
  filterOptions: FilterOptions;
  setFilterOptions: (options: Partial<FilterOptions>) => void;
  resetFilters: () => void;
  incomeCategories: string[];
  expenseCategories: string[];
  addCategory: (category: string, type: TransactionType) => void;
  deleteCategory: (category: string, type: TransactionType) => void;
  setActivePeriod: (period: Period) => void;
  activePeriod: Period;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

interface TransactionProviderProps {
  children: ReactNode;
}

const DEFAULT_FILTER_OPTIONS: FilterOptions = {
  startDate: null,
  endDate: null,
  category: null,
  type: 'all',
  searchTerm: '',
};

export const TransactionProvider: React.FC<TransactionProviderProps> = ({ children }) => {
  const [transactions, setTransactions] = useLocalStorage<Transaction[]>('finance-transactions', []);
  const [filterOptions, setFilterOptionsState] = useState<FilterOptions>(DEFAULT_FILTER_OPTIONS);
  const [activePeriod, setActivePeriod] = useState<Period>('month');
  
  const [incomeCategories, setIncomeCategories] = useLocalStorage<string[]>(
    'finance-income-categories',
    DEFAULT_INCOME_CATEGORIES
  );
  
  const [expenseCategories, setExpenseCategories] = useLocalStorage<string[]>(
    'finance-expense-categories',
    DEFAULT_EXPENSE_CATEGORIES
  );

  // Update date filters when period changes
  useEffect(() => {
    const today = new Date();
    let startDate: string | null = null;
    let endDate: string | null = null;

    switch (activePeriod) {
      case 'week':
        startDate = startOfWeek(today, { weekStartsOn: 1 }).toISOString();
        endDate = endOfWeek(today, { weekStartsOn: 1 }).toISOString();
        break;
      case 'month':
        startDate = startOfMonth(today).toISOString();
        endDate = endOfMonth(today).toISOString();
        break;
      case 'year':
        startDate = startOfYear(today).toISOString();
        endDate = endOfYear(today).toISOString();
        break;
      case 'all':
        startDate = null;
        endDate = null;
        break;
    }

    setFilterOptionsState(prev => ({
      ...prev,
      startDate,
      endDate,
    }));
  }, [activePeriod]);

  const setFilterOptions = (options: Partial<FilterOptions>) => {
    setFilterOptionsState(prev => ({ ...prev, ...options }));
  };

  const resetFilters = () => {
    setFilterOptionsState(DEFAULT_FILTER_OPTIONS);
    setActivePeriod('month');
  };

  const filteredTransactions = useMemo(() => {
    return transactions.filter(transaction => {
      // Filter by date range
      if (filterOptions.startDate && transaction.date) {
        const transactionDate = new Date(transaction.date);
        const startDate = new Date(filterOptions.startDate);
        if (isBefore(transactionDate, startDate)) return false;
      }

      if (filterOptions.endDate && transaction.date) {
        const transactionDate = new Date(transaction.date);
        const endDate = new Date(filterOptions.endDate);
        if (isAfter(transactionDate, endDate)) return false;
      }

      // Filter by category
      if (filterOptions.category && transaction.category !== filterOptions.category) {
        return false;
      }

      // Filter by type
      if (filterOptions.type !== 'all' && transaction.type !== filterOptions.type) {
        return false;
      }

      // Filter by search term
      if (filterOptions.searchTerm) {
        const searchTermLower = filterOptions.searchTerm.toLowerCase();
        return (
          transaction.description.toLowerCase().includes(searchTermLower) ||
          transaction.category.toLowerCase().includes(searchTermLower)
        );
      }

      return true;
    });
  }, [transactions, filterOptions]);

  const balanceSummary = useMemo((): BalanceSummary => {
    const summary = filteredTransactions.reduce(
      (acc, transaction) => {
        if (transaction.type === 'income') {
          acc.totalIncome += transaction.amount;
        } else {
          acc.totalExpense += transaction.amount;
        }
        return acc;
      },
      { totalIncome: 0, totalExpense: 0, netBalance: 0 }
    );

    summary.netBalance = summary.totalIncome - summary.totalExpense;
    return summary;
  }, [filteredTransactions]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: uuidv4(),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const updateTransaction = (transaction: Transaction) => {
    setTransactions(prev =>
      prev.map(item => (item.id === transaction.id ? transaction : item))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(transaction => transaction.id !== id));
  };

  const addCategory = (category: string, type: TransactionType) => {
    if (type === 'income') {
      if (!incomeCategories.includes(category)) {
        setIncomeCategories([...incomeCategories, category]);
      }
    } else {
      if (!expenseCategories.includes(category)) {
        setExpenseCategories([...expenseCategories, category]);
      }
    }
  };

  const deleteCategory = (category: string, type: TransactionType) => {
    if (type === 'income') {
      setIncomeCategories(incomeCategories.filter(c => c !== category));
    } else {
      setExpenseCategories(expenseCategories.filter(c => c !== category));
    }
  };

  const value = {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    filteredTransactions,
    balanceSummary,
    filterOptions,
    setFilterOptions,
    resetFilters,
    incomeCategories,
    expenseCategories,
    addCategory,
    deleteCategory,
    setActivePeriod,
    activePeriod,
  };

  return <TransactionContext.Provider value={value}>{children}</TransactionContext.Provider>;
};

export const useTransactions = () => {
  const context = useContext(TransactionContext);
  if (context === undefined) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return context;
};