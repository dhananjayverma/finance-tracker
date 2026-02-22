import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { useTransactions } from '../../context/TransactionContext';
import { formatDate } from '../../utils/formatters';
import { format, parseISO, compareAsc } from 'date-fns';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface DateTotal {
  date: string;
  income: number;
  expense: number;
}

const BarChart: React.FC = () => {
  const { filteredTransactions, activePeriod } = useTransactions();
  const [dateTotals, setDateTotals] = useState<DateTotal[]>([]);

  useEffect(() => {
    const totals: Record<string, { income: number; expense: number }> = {};
    
    // Group transactions by date (formatted based on period)
    filteredTransactions.forEach((transaction) => {
      const date = parseISO(transaction.date);
      let formattedDate: string;
      
      // Format the date based on the active period
      switch (activePeriod) {
        case 'week':
          formattedDate = format(date, 'EEE'); // Mon, Tue, etc.
          break;
        case 'month':
          formattedDate = format(date, 'dd'); // 01, 02, etc.
          break;
        case 'year':
          formattedDate = format(date, 'MMM'); // Jan, Feb, etc.
          break;
        default:
          formattedDate = format(date, 'MMM yyyy'); // Jan 2023, Feb 2023, etc.
          break;
      }
      
      // Initialize if it doesn't exist
      if (!totals[formattedDate]) {
        totals[formattedDate] = { income: 0, expense: 0 };
      }
      
      // Add amount to the correct category
      if (transaction.type === 'income') {
        totals[formattedDate].income += transaction.amount;
      } else {
        totals[formattedDate].expense += transaction.amount;
      }
    });
    
    // Convert to array and sort by date
    const dateOrder: string[] = [];
    if (activePeriod === 'week') {
      // Define the order of days for weekly view
      dateOrder.push('Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun');
    } else if (activePeriod === 'month') {
      // For months with 31 days
      for (let i = 1; i <= 31; i++) {
        dateOrder.push(i.toString().padStart(2, '0'));
      }
    } else if (activePeriod === 'year') {
      // Order by month
      dateOrder.push('Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec');
    }
    
    let result: DateTotal[];
    
    // If we have a predefined order, use it
    if (dateOrder.length > 0) {
      // Create a dict of totals with the predefined order
      result = dateOrder
        .filter(date => totals[date]) // Only include dates that have transactions
        .map(date => ({
          date,
          income: totals[date]?.income || 0,
          expense: totals[date]?.expense || 0,
        }));
    } else {
      // For "all time" view, just use the data we have and sort by date
      result = Object.entries(totals).map(([date, amounts]) => ({
        date,
        income: amounts.income,
        expense: amounts.expense,
      }));
      
      // Sort result by date (for "all time" view)
      if (activePeriod === 'all') {
        result.sort((a, b) => {
          // Parse the formatted date strings back to Date objects
          const dateA = new Date(a.date);
          const dateB = new Date(b.date);
          return compareAsc(dateA, dateB);
        });
      }
    }
    
    setDateTotals(result);
  }, [filteredTransactions, activePeriod]);

  const chartData = {
    labels: dateTotals.map((item) => item.date),
    datasets: [
      {
        label: 'Income',
        data: dateTotals.map((item) => item.income),
        backgroundColor: 'rgba(34, 197, 94, 0.7)', // success-500 with opacity
        borderColor: 'rgba(34, 197, 94, 1)',
        borderWidth: 1,
      },
      {
        label: 'Expenses',
        data: dateTotals.map((item) => item.expense),
        backgroundColor: 'rgba(239, 68, 68, 0.7)', // error-500 with opacity
        borderColor: 'rgba(239, 68, 68, 1)',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: {
            family: '"Inter", sans-serif',
            size: 12,
          },
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.dataset.label || '';
            const value = context.raw || 0;
            return `${label}: $${value.toFixed(2)}`;
          }
        }
      }
    },
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      x: {
        grid: {
          display: false,
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return '$' + value;
          },
        },
      },
    },
  };
  
  let title = '';
  switch (activePeriod) {
    case 'week':
      title = 'This Week';
      break;
    case 'month':
      title = 'This Month';
      break;
    case 'year':
      title = 'This Year';
      break;
    default:
      title = 'All Time';
      break;
  }

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-sm p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Income vs Expenses: {title}</h2>
      
      {dateTotals.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">No data available for the selected period.</p>
        </div>
      ) : (
        <div className="h-72">
          <Bar data={chartData} options={chartOptions} />
        </div>
      )}
    </motion.div>
  );
};

export default BarChart;