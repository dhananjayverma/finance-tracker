import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BalanceSummary from '../Summary/BalanceSummary';
import TransactionList from '../Transaction/TransactionList';
import PieChart from '../Charts/PieChart';
import BarChart from '../Charts/BarChart';
import FilterPanel from '../Filters/FilterPanel';
import TransactionModal from '../Transaction/TransactionModal';
import Header from './Header';

const Dashboard: React.FC = () => {
  const [isTransactionModalOpen, setIsTransactionModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header openTransactionModal={() => setIsTransactionModalOpen(true)} />
      
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 gap-6">
          {/* Balance Summary */}
          <BalanceSummary />
          
          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <PieChart />
            <BarChart />
          </div>
          
          {/* Filters and Transactions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <FilterPanel />
            </div>
            <div className="lg:col-span-2">
              <TransactionList />
            </div>
          </div>
        </div>
      </main>
      
      {/* Add Transaction Modal */}
      <TransactionModal 
        isOpen={isTransactionModalOpen}
        onClose={() => setIsTransactionModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;