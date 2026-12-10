import { useState, useEffect } from 'react';
import Summary from './components/Summary.jsx';
import TransactionList from './components/TransactionList.jsx';
import TransactionForm from './components/TransactionForm.jsx';

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    const tersimpan = localStorage.getItem("transactions");
    return tersimpan ? JSON.parse(tersimpan) : [];
  });
  const [editing, setEditing] = useState("");
  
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

  function buttonUpdateTransaction(id){
    const currentTransaction = transactions.find(item => item.id === id);
    setEditing(currentTransaction)
  }

  function updateTransaction(id, dataBaru) {
    const index = transactions.findIndex((item) => item.id === id);
    const currentTransactions = transactions.toSpliced(index, 1, dataBaru);
    setTransactions(currentTransactions);
    setEditing(null);
  }

  const totalIncome = calculateTotal("income");
  const totalExpense = calculateTotal("expense");


  return (
    <>
      <h1>Aplikasi Pencatatan Uang</h1>
      <Summary totalIncome={totalIncome} totalExpense={totalExpense} />

      <TransactionForm onAddTransaction={addTransaction} key={editing?.id ?? "baru"} editing={editing} onUpdateTransaction={updateTransaction}/>

      <TransactionList transactions={transactions} onDelete={deleteTransaction} buttonUpdateTransaction={buttonUpdateTransaction}/>
    </>
  )
}