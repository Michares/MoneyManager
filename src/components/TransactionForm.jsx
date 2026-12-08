import { useState } from 'react';

export default function TransactionForm({onAddTransaction}){
    const [type, setType] = useState("expense");
    const [category, setCategory] = useState("");
    const [amount, setAmount] = useState("");
    const [date, setDate] = useState("");
    const [note, setNote] = useState("");

    
    function submitForm(e) {
        e.preventDefault()
        if(amount <= 0) return;
        const newData = {
            id : Date.now(), type, category, amount : Number(amount), date, note
        }
        onAddTransaction(newData);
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
            <input type="text" id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value) }/><br/>
            <label htmlFor="amount">Amount: </label>
            <input type="number" id="amount" name="amount" value={amount} onChange={(e) => setAmount(e.target.value) }/><br/>
            <label htmlFor="date">Date: </label>
            <input type="date" id="date" name="date" value={date} onChange={(e) => setDate(e.target.value) } required/><br/>
            <label htmlFor="note">Note: </label>
            <input type="text" id="note" name="note" value={note} onChange={(e) => setNote(e.target.value) }/>
            <button type="submit">Submit</button>
        </form>
    );
}