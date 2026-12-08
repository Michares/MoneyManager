
export default function Summary({totalIncome, totalExpense}) {
    return (
        <>
        <p>Total Pemasukan: Rp {totalIncome.toLocaleString("id-ID")}</p>
        <p>Total Pengeluaran: Rp {totalExpense.toLocaleString("id-ID")}</p>
        <p>Total Saldo: Rp {(totalIncome - totalExpense).toLocaleString("id-ID")}</p>
        </>
    )
}