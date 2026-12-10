export default function TransactionList({transactions, onDelete, buttonUpdateTransaction}) {
    return (
        <ul>
            {transactions.map(item => (
                <li key={item.id}>
                <span>{item.category}</span><br/>
                <span>{item.type === "income"? "+" : "-"} Rp {item.amount.toLocaleString("id-ID")}</span><br/>
                <span>{item.date}</span><br/>
                <span>{item.note}</span><br/>
                <button onClick={() => onDelete(item.id)}>Hapus Data</button><br/>
                <button onClick={() => buttonUpdateTransaction(item.id)}>Update Data</button>
                </li>
            ))}
      </ul>
    )
}