import { useState } from 'react';

const transactionsData = [
  {
    id: 1,
    type: "expense",
    category: "Food",
    amount: 50000,
    date: "2026-12-03",
    note: "Beli Nasi Padang",
  },
  {
    id: 2,
    type: "expense",
    category: "Transportation",
    amount: 25000,
    date: "2026-12-03",
    note: "Isi Bensin",
  },
  {
    id: 3,
    type: "income",
    category: "Gaji",
    amount: 4000000,
    date: "2026-12-03",
    note: "Gajian dari kerja",
  }
];

function App() {
  const [transactions, setTransactions] = useState(transactionsData);

  function calculateTotal(type) {
    return transactions.filter(item => item.type === type).reduce((total,item) => total + item.amount, 0);
  }

  function deleteTransaction(id) {
    const currentTransactions = transactions.filter(item => item.id !== id);
    setTransactions(currentTransactions);
  }

  const totalIncome = calculateTotal("income");
  const totalExpense = calculateTotal("expense");

  return (
    <>
      <h1>Aplikasi Pencatatan Uang</h1>
      <p>Total Pemasukan: Rp {totalIncome.toLocaleString("id-ID")}</p>
      <p>Total Pengeluaran: Rp {totalExpense.toLocaleString("id-ID")}</p>
      <p>Total Saldo: Rp {(totalIncome - totalExpense).toLocaleString("id-ID")}</p>

      <ul>
        {transactions.map(item => (
            <li key={item.id}>
              <span>{item.category}</span><br/>
              <span>{item.type === "income"? "+" : "-"} Rp {item.amount.toLocaleString("id-ID")}</span><br/>
              <span>{item.date}</span><br/>
              <span>{item.note}</span><br/>
              <button onClick={() => deleteTransaction(item.id)}>Hapus Data</button>
            </li>
        ))}
      </ul>
    </>
  )
}

export default App
