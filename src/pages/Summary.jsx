import { useMemo, useState } from "react";
import { exportCSV } from "../utils/csvExport.jsx";

export default function Summary() {
  // memoized transactions (ESLint-safe)
  const transactions = useMemo(() => {
    return JSON.parse(localStorage.getItem("pf_transactions")) || [];
  }, []);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  // filter logic
  const filtered = useMemo(() => {
    return transactions.filter(t => {
      const matchSearch = t.category
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchType =
        type === "all" || t.type === type;

      return matchSearch && matchType;
    });
  }, [transactions, search, type]);

  // totals
  const totalIncome = filtered
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = filtered
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  // category summary
  const categorySummary = useMemo(() => {
    return filtered.reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {});
  }, [filtered]);

  return (
    <div className="app">
      <h2>Transaction Summary</h2>

      {/* Filters */}
      <div className="card">
        <input
          placeholder="Search by category"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={type}
          onChange={e => setType(e.target.value)}
        >
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <button
          onClick={() =>
            exportCSV("transaction-summary.csv", filtered)
          }
        >
          Export CSV
        </button>
      </div>

      {/* Totals */}
      <div className="cards">
        <div className="card income">
          <h4>Total Income</h4>
          <p>₹{totalIncome}</p>
        </div>

        <div className="card expense">
          <h4>Total Expense</h4>
          <p>₹{totalExpense}</p>
        </div>
      </div>

      {/* Category Summary */}
      <div className="card">
        <h3>Category Summary</h3>
        {Object.keys(categorySummary).length === 0 ? (
          <p>No data found</p>
        ) : (
          <ul>
            {Object.entries(categorySummary).map(
              ([cat, amt]) => (
                <li key={cat}>
                  {cat} : ₹{amt}
                </li>
              )
            )}
          </ul>
        )}
      </div>

      {/* Transaction List */}
      <div className="card">
        <h3>Transactions</h3>
        {filtered.length === 0 ? (
          <p>No transactions found</p>
        ) : (
          <ul>
            {filtered.map(t => (
              <li key={t.id}>
  {t.date} | {t.account} | {t.type} | {t.category} | ₹{t.amount}
</li>

            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
