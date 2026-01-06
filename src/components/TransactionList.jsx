export default function TransactionList({
  transactions,
  setTransactions,
  setEditTransaction
}) {
  if (transactions.length === 0) {
    return <p>No transactions yet</p>;
  }

  const remove = id => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <div className="card">
      <h3>Transaction History</h3>

      <ul>
        {transactions.map(t => (
          <li key={t.id} className={t.type}>
            <div>
              {t.date} | {t.category} | ₹{t.amount}
              <span className="account-badge">
                {t.account}
              </span>
            </div>

            <div>
              <button onClick={() => setEditTransaction(t)}>
                ✏️
              </button>
              <button onClick={() => remove(t.id)}>
                ❌
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
