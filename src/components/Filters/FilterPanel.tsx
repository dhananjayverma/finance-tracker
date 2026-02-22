import React from 'react';
import { useTransactions } from '../../context/TransactionContext';
import { motion } from 'framer-motion';
import { Filter, X } from 'lucide-react';

const FilterPanel: React.FC = () => {
  const { 
    filterOptions, 
    setFilterOptions, 
    resetFilters,
    incomeCategories,
    expenseCategories,
  } = useTransactions();
  
  const allCategories = [...incomeCategories, ...expenseCategories].sort();
  
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-sm p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center space-x-2">
          <Filter size={18} className="text-gray-500" />
          <h2 className="text-xl font-semibold text-gray-800">Filters</h2>
        </div>
        
        <button
          onClick={resetFilters}
          className="text-sm text-secondary-500 hover:text-secondary-600 flex items-center space-x-1"
        >
          <X size={14} />
          <span>Reset</span>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Transaction Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Transaction Type
          </label>
          <select
            value={filterOptions.type}
            onChange={(e) => setFilterOptions({ type: e.target.value as any })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="all">All Types</option>
            <option value="income">Income Only</option>
            <option value="expense">Expenses Only</option>
          </select>
        </div>
        
        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Category
          </label>
          <select
            value={filterOptions.category || ''}
            onChange={(e) => setFilterOptions({ category: e.target.value || null })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">All Categories</option>
            {allCategories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
        
        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Start Date
          </label>
          <input
            type="date"
            value={filterOptions.startDate || ''}
            onChange={(e) => setFilterOptions({ startDate: e.target.value || null })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            End Date
          </label>
          <input
            type="date"
            value={filterOptions.endDate || ''}
            onChange={(e) => setFilterOptions({ endDate: e.target.value || null })}
            className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>
      </div>
    </motion.div>
  );
};

export default FilterPanel;