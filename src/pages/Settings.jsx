import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Settings({ theme, toggleTheme }) {
  const navigate = useNavigate();

  const [defaultAccount, setDefaultAccount] = useState(
    localStorage.getItem("pf_default_account") || "Cash"
  );

  const saveDefaultAccount = value => {
    setDefaultAccount(value);
    localStorage.setItem("pf_default_account", value);
  };

  const clearTransactions = () => {
    if (confirm("Are you sure you want to clear all transactions?")) {
      localStorage.removeItem("pf_transactions");
      alert("All transactions cleared");
      location.reload();
    }
  };

  const resetBudgets = () => {
    if (confirm("Reset all monthly budgets?")) {
      Object.keys(localStorage)
        .filter(key => key.startsWith("pf_budget_"))
        .forEach(key => localStorage.removeItem(key));
      alert("Budgets reset");
    }
  };

  return (
    <div className="app">
      <div className="dashboard-header">
        <h2>Settings</h2>
        <button onClick={() => navigate("/")}>⬅ Back</button>
      </div>

      {/* THEME */}
      <div className="card">
        <h3>Theme</h3>
        <button onClick={toggleTheme}>
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>

      {/* DEFAULT ACCOUNT */}
      <div className="card">
        <h3>Default Account</h3>
        <select
          value={defaultAccount}
          onChange={e => saveDefaultAccount(e.target.value)}
        >
          <option value="Cash">Cash</option>
          <option value="Bank">Bank</option>
          <option value="Wallet">Wallet</option>
        </select>
        <p className="sub-text">
          New transactions will use this account by default
        </p>
      </div>

      {/* BUDGET RESET */}
      <div className="card">
        <h3>Budget</h3>
        <button onClick={resetBudgets}>
          Reset All Budgets
        </button>
      </div>

      {/* DANGER ZONE */}
      <div className="card danger">
        <h3>Danger Zone</h3>
        <button className="danger-btn" onClick={clearTransactions}>
          Clear All Transactions
        </button>
      </div>
    </div>
  );
}
