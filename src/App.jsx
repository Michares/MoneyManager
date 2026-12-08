import { useState, useEffect } from 'react';
import Summary from './components/Summary.jsx';
import TransactionList from './components/TransactionList.jsx';
import TransactionForm from './components/TransactionForm.jsx';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const tersimpan = localStorage.getItem("transactions");
    return tersimpan ? JSON.parse(tersimpan) : [];
  });
  
  useEffect(() => {
      localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);
  

  function calculateTotal(type) {
    return transactions.filter(item => item.type === type).reduce((total,item) => total + item.amount, 0);
  }

  function deleteTransaction(id) {
    const currentTransactions = transactions.filter(item => item.id !== id);
    setTransactions(currentTransactions);
  }

  function addTransaction(newData) {
    const newTransactions = [...transactions, newData];
    setTransactions(newTransactions);
  }

  const totalIncome = calculateTotal("income");
  const totalExpense = calculateTotal("expense");


  return (
    <>
      <h1>Aplikasi Pencatatan Uang</h1>
      <Summary totalIncome={totalIncome} totalExpense={totalExpense} />

      <TransactionForm onAddTransaction={addTransaction}/>

      <TransactionList transactions={transactions} onDelete={deleteTransaction}/>
    </>
  )
}