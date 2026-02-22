export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

export const getColorForCategory = (category: string): string => {
  // Map categories to predictable colors based on string hash
  const categoryColors: Record<string, string> = {
    'Salary': '#10B981', // primary-500
    'Freelance': '#6366F1', // secondary-500
    'Investment': '#F59E0B', // accent-500
    'Food': '#EF4444', // error-500
    'Transport': '#8B5CF6', // violet-500
    'Entertainment': '#EC4899', // pink-500
    'Housing': '#3B82F6', // blue-500
    'Utilities': '#F97316', // orange-500
    'Healthcare': '#14B8A6', // teal-500
    'Education': '#6366F1', // indigo-500
    'Shopping': '#8B5CF6', // violet-500
    'Other': '#6B7280', // gray-500
  };

  // Return mapped color or generate one based on category name
  return categoryColors[category] || generateColorFromString(category);
};

const generateColorFromString = (str: string): string => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  let color = '#';
  for (let i = 0; i < 3; i++) {
    const value = (hash >> (i * 8)) & 0xFF;
    color += ('00' + value.toString(16)).substr(-2);
  }
  return color;
};