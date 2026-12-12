import { useState } from 'react';

export default function TransactionForm({onAddTransaction, editing, onUpdateTransaction, onCancelUpdateTransaction}){
    const [type, setType] = useState(editing?.type ?? "expense");
    const [category, setCategory] = useState(editing?.category ?? "");
    const [amount, setAmount] = useState(editing?.amount ?? "");
    const [date, setDate] = useState(editing?.date ?? "");
    const [note, setNote] = useState(editing?.note ?? "");

    
    function submitForm(e) {
        e.preventDefault()
        if(amount <= 0) return;
        if(editing){
            const newData = {
            id : editing.id, type, category, amount : Number(amount), date, note
            }
            onUpdateTransaction(editing.id, newData)
        }else{
            const newData = {
            id : Date.now(), type, category, amount : Number(amount), date, note
            }
            onAddTransaction(newData);
        }
        setCategory("");
        setAmount("");
        setDate("");
        setNote("");
    }

    return (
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
            <input type="text" id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value) } class="border rounded-lg shadow"/><br/>
            <label htmlFor="amount">Amount: </label>
            <input type="number" id="amount" name="amount" value={amount} onChange={(e) => setAmount(e.target.value) } class="border rounded-lg shadow"/><br/>
            <label htmlFor="date">Date: </label>
            <input type="date" id="date" name="date" value={date} onChange={(e) => setDate(e.target.value) } required class="border rounded-lg shadow"/><br/>
            <label htmlFor="note">Note: </label>
            <input type="text" id="note" name="note" value={note} onChange={(e) => setNote(e.target.value) } class="border rounded-lg shadow"/>
            <button type="submit" className="bg-sky-600 text-white">{editing ? "Simpan Perubahan" : "Tambah"}</button><br/>
            {editing ? <button type="button" onClick={onCancelUpdateTransaction} className="bg-red-600 text-white">Batal</button> : null}
        </form>
    );
}