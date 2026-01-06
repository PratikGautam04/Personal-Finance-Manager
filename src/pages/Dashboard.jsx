import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import SummaryCards from "../components/SummaryCards";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";
import Charts from "../components/Charts";
import BudgetBar from "../components/BudgetBar";
import Toast from "../components/Toast";
import useToast from "../hooks/useToast.jsx";

export default function Dashboard({
  user,
  onLogout,
  theme,
  toggleTheme
}) {
  const navigate = useNavigate();

  // ✅ toast hook
  const { toast, showToast } = useToast();

  // transactions
  const [transactions, setTransactions] = useState(() => {
    const saved = localStorage.getItem("pf_transactions");
    return saved ? JSON.parse(saved) : [];
  });

  // edit transaction
  const [editTransaction, setEditTransaction] = useState(null);

  // month filter
  const [month, setMonth] = useState(new Date().getMonth());

  // persist data
  useEffect(() => {
    localStorage.setItem(
      "pf_transactions",
      JSON.stringify(transactions)
    );
  }, [transactions]);

  // month filter logic
  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => {
      const tMonth = new Date(t.date).getMonth();
      return tMonth === Number(month);
    });
  }, [transactions, month]);

  // calculations
  const income = filteredTransactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = filteredTransactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="app">
      {/* HEADER */}
      <div className="dashboard-header">
        <div>
          <h2>Welcome, {user.name}</h2>
          <p className="sub-text">Track your personal finances</p>
        </div>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          {/* 🔹 NEW: Settings button */}
          <button onClick={() => navigate("/settings")}>
            Settings
          </button>

          <button onClick={() => navigate("/summary")}>
            Transaction Summary
          </button>

          <button onClick={toggleTheme}>
            {theme === "light" ? "🌙 Dark" : "☀️ Light"}
          </button>

          <button onClick={onLogout}>Logout</button>
        </div>
      </div>

      {/* MONTH FILTER */}
      <div className="month-filter">
        <label>Month:</label>
        <select
          value={month}
          onChange={e => setMonth(Number(e.target.value))}
        >
          {[
            "January","February","March","April","May","June",
            "July","August","September","October","November","December"
          ].map((m, index) => (
            <option key={index} value={index}>
              {m}
            </option>
          ))}
        </select>
      </div>

      {/* SUMMARY */}
      <SummaryCards
        income={income}
        expense={expense}
        balance={income - expense}
      />

      {/* BUDGET */}
      <BudgetBar expense={expense} month={month} />

      {/* CHARTS */}
      <Charts transactions={filteredTransactions} />

      {/* FORM */}
      <TransactionForm
        setTransactions={setTransactions}
        editTransaction={editTransaction}
        setEditTransaction={setEditTransaction}
        showToast={showToast}
      />

      {/* LIST */}
      {filteredTransactions.length === 0 ? (
        <p style={{ marginTop: "20px" }}>
          No transactions for this month
        </p>
      ) : (
        <TransactionList
          transactions={filteredTransactions}
          setTransactions={setTransactions}
          setEditTransaction={setEditTransaction}
        />
      )}

      {/* TOAST */}
      <Toast toast={toast} />
    </div>
  );
}
