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

export default function App() {
  const [transactions, setTransactions] = useState(transactionsData);
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  

  function calculateTotal(type) {
    return transactions.filter(item => item.type === type).reduce((total,item) => total + item.amount, 0);
  }

  function deleteTransaction(id) {
    const currentTransactions = transactions.filter(item => item.id !== id);
    setTransactions(currentTransactions);
  }

  function submitForm(e) {
    e.preventDefault()
    if(amount <= 0) return;
    const newData = {
      id : Date.now(), type, category, amount : Number(amount), date, note
    }
    const newTransactions = [...transactions, newData];
    setTransactions(newTransactions);
    setCategory("");
    setAmount("");
    setDate("");
    setNote("");
  }

  const totalIncome = calculateTotal("income");
  const totalExpense = calculateTotal("expense");

  return (
    <>
      <h1>Aplikasi Pencatatan Uang</h1>
      <p>Total Pemasukan: Rp {totalIncome.toLocaleString("id-ID")}</p>
      <p>Total Pengeluaran: Rp {totalExpense.toLocaleString("id-ID")}</p>
      <p>Total Saldo: Rp {(totalIncome - totalExpense).toLocaleString("id-ID")}</p>

      <form onSubmit={submitForm}>
        <label htmlFor="type">Choose a Type: </label>
        <select
          id="type"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select><br/>
        <label htmlFor="category">Category: </label>
        <input type="text" id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value) }/><br/>
        <label htmlFor="amount">Amount: </label>
        <input type="number" id="amount" name="amount" value={amount} onChange={(e) => setAmount(e.target.value) }/><br/>
        <label htmlFor="date">Date: </label>
        <input type="date" id="date" name="date" value={date} onChange={(e) => setDate(e.target.value) } required/><br/>
        <label htmlFor="note">Note: </label>
        <input type="text" id="note" name="note" value={note} onChange={(e) => setNote(e.target.value) }/>
        <button type="submit">Submit</button>
      </form>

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