import React from 'react';
import { TransactionProvider } from './context/TransactionContext';
import Dashboard from './components/Layout/Dashboard';

function App() {
  return (
    <TransactionProvider>
      <Dashboard />
    </TransactionProvider>
  );
}

export default App;