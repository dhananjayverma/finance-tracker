import React, { useEffect, useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import { useTransactions } from '../../context/TransactionContext';
import { CategoryTotal } from '../../types';
import { getColorForCategory } from '../../utils/formatters';
import { motion } from 'framer-motion';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChart: React.FC = () => {
  const { filteredTransactions, filterOptions } = useTransactions();
  const [categoryTotals, setCategoryTotals] = useState<CategoryTotal[]>([]);

  useEffect(() => {
    const totals: Record<string, number> = {};
    
    // Filter transactions by the current type filter
    const transactions = filterOptions.type !== 'all'
      ? filteredTransactions.filter(t => t.type === filterOptions.type)
      : filteredTransactions;
    
    // Calculate totals by category
    transactions.forEach((transaction) => {
      const { category, amount } = transaction;
      if (!totals[category]) {
        totals[category] = 0;
      }
      totals[category] += amount;
    });
    
    // Convert to array and sort by total
    const result = Object.entries(totals)
      .map(([category, total]) => ({
        category,
        total,
        color: getColorForCategory(category),
      }))
      .sort((a, b) => b.total - a.total);
    
    setCategoryTotals(result);
  }, [filteredTransactions, filterOptions.type]);

  const chartData = {
    labels: categoryTotals.map((item) => item.category),
    datasets: [
      {
        data: categoryTotals.map((item) => item.total),
        backgroundColor: categoryTotals.map((item) => item.color),
        borderColor: categoryTotals.map((item) => item.color),
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          font: {
            family: '"Inter", sans-serif',
            size: 12,
          },
          padding: 16,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = Math.round((value / total) * 100);
            return `${label}: $${value.toFixed(2)} (${percentage}%)`;
          }
        }
      }
    },
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-sm p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-4">
        {filterOptions.type === 'income' 
          ? 'Income by Category' 
          : filterOptions.type === 'expense' 
            ? 'Expenses by Category' 
            : 'Spending by Category'}
      </h2>
      
      {categoryTotals.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No data available for the selected filters.</p>
        </div>
      ) : (
        <div className="h-72">
          <Pie data={chartData} options={chartOptions} />
        </div>
      )}
    </motion.div>
  );
};

export default PieChart;