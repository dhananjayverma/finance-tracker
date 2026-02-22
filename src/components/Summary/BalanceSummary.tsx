import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import { formatCurrency } from '../../utils/formatters';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUp, Wallet } from 'lucide-react';

const BalanceSummary: React.FC = () => {
  const { balanceSummary, activePeriod, setActivePeriod } = useTransactions();
  const { totalIncome, totalExpense, netBalance } = balanceSummary;

  const periods = [
    { id: 'week', label: 'Week' },
    { id: 'month', label: 'Month' },
    { id: 'year', label: 'Year' },
    { id: 'all', label: 'All Time' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-5">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Balance Summary</h2>
        
        <div className="flex border border-gray-200 rounded-lg overflow-hidden">
          {periods.map((period) => (
            <button
              key={period.id}
              className={`px-3 py-1.5 text-sm transition-colors ${
                activePeriod === period.id
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
              onClick={() => setActivePeriod(period.id as any)}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Net Balance */}
        <motion.div 
          className="bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-lg p-4 shadow-md"
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-white/90 font-medium">Net Balance</h3>
            <Wallet size={20} className="text-white/80" />
          </div>
          <p className="text-2xl font-semibold mt-2">{formatCurrency(netBalance)}</p>
        </motion.div>

        {/* Income */}
        <motion.div 
          className="bg-gradient-to-r from-success-500 to-green-600 text-white rounded-lg p-4 shadow-md"
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-white/90 font-medium">Total Income</h3>
            <ArrowUp size={20} className="text-white/80" />
          </div>
          <p className="text-2xl font-semibold mt-2">{formatCurrency(totalIncome)}</p>
        </motion.div>

        {/* Expenses */}
        <motion.div 
          className="bg-gradient-to-r from-error-500 to-red-600 text-white rounded-lg p-4 shadow-md"
          whileHover={{ y: -3 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-white/90 font-medium">Total Expenses</h3>
            <ArrowDown size={20} className="text-white/80" />
          </div>
          <p className="text-2xl font-semibold mt-2">{formatCurrency(totalExpense)}</p>
        </motion.div>
      </div>
    </div>
  );
};

export default BalanceSummary;