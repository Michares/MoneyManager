import { useState, useEffect } from 'react';
import Summary from './components/Summary.jsx';
import TransactionList from './components/TransactionList.jsx';
import TransactionForm from './components/TransactionForm.jsx';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const tersimpan = localStorage.getItem("transactions");
    return tersimpan ? JSON.parse(tersimpan) : [];
  });
  const [editing, setEditing] = useState(null);
  
  useEffect(() => {
      localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);
  

  function calculateTotal(type) {
    return transactions.filter(item => item.type === type).reduce((total,item) => total + item.amount, 0);
  }

  function deleteTransaction(id) {
    if(editing?.id === id){
      setEditing(null);
    }
    const currentTransactions = transactions.filter(item => item.id !== id);
    setTransactions(currentTransactions);
  }

  function addTransaction(newData) {
    const newTransactions = [...transactions, newData];
    setTransactions(newTransactions);
  }

  function buttonUpdateTransaction(id){
    const currentTransaction = transactions.find(item => item.id === id);
    setEditing(currentTransaction)
  }

  function updateTransaction(id, dataBaru) {
    const currentTransactions = transactions.map(item => item.id === id ? dataBaru : item);
    setTransactions(currentTransactions);
    setEditing(null);
  }

  function cancelUpdateTransaction() {
    setEditing(null);
  }

  const totalIncome = calculateTotal("income");
  const totalExpense = calculateTotal("expense");


  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className='text-4xl py-4'>Aplikasi Pencatatan Uang</h1>
      <Summary totalIncome={totalIncome} totalExpense={totalExpense} />

      <TransactionForm onAddTransaction={addTransaction} key={editing?.id ?? "baru"} editing={editing} onUpdateTransaction={updateTransaction} onCancelUpdateTransaction={cancelUpdateTransaction}/>

      <TransactionList transactions={transactions} onDelete={deleteTransaction} buttonUpdateTransaction={buttonUpdateTransaction} />
    </div>
  )
}