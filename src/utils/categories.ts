import { getColorForCategory } from './formatters';

export const DEFAULT_INCOME_CATEGORIES = [
  'Salary',
  'Freelance',
  'Investment',
  'Gift',
  'Other Income',
];

export const DEFAULT_EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Entertainment',
  'Housing',
  'Utilities',
  'Healthcare',
  'Education',
  'Shopping',
  'Travel',
  'Other Expense',
];

export const getAllCategories = () => {
  return [...DEFAULT_INCOME_CATEGORIES, ...DEFAULT_EXPENSE_CATEGORIES];
};

export const getCategoriesWithColors = () => {
  return getAllCategories().map(category => ({
    name: category,
    color: getColorForCategory(category),
  }));
};