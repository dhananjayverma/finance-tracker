import React from 'react';
import { DollarSign, PlusCircle } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeaderProps {
  openTransactionModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ openTransactionModal }) => {
  return (
    <motion.header 
      className="bg-white shadow-sm py-4 sticky top-0 z-10"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <motion.div
            className="bg-primary-500 text-white p-2 rounded-full"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <DollarSign size={24} />
          </motion.div>
          <h1 className="text-xl font-semibold text-gray-800">Finance Tracker</h1>
        </div>
        
        <motion.button
          className="flex items-center space-x-1 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
          onClick={openTransactionModal}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <PlusCircle size={18} />
          <span>Add Transaction</span>
        </motion.button>
      </div>
    </motion.header>
  );
};

export default Header;