import { useEffect, useState } from "react";

export default function BudgetBar({ expense, month }) {
  const key = `pf_budget_${month}`;

  const [budget, setBudget] = useState(() => {
    return Number(localStorage.getItem(key)) || "";
  });

  useEffect(() => {
    if (budget !== "") {
      localStorage.setItem(key, budget);
    }
  }, [budget, key]);

  const remaining = budget ? budget - expense : 0;
  const percent = budget ? Math.min((expense / budget) * 100, 100) : 0;

  return (
    <div className="card">
      <h3>Monthly Budget</h3>

      <input
        type="number"
        placeholder="Set monthly expense budget"
        value={budget}
        onChange={e => setBudget(Number(e.target.value))}
      />

      {budget && (
        <>
          <div className="budget-info">
            <span>Spent: ₹{expense}</span>
            <span>Remaining: ₹{remaining}</span>
          </div>

          <div className="budget-bar">
            <div
              className={`budget-progress ${
                expense > budget ? "danger" : ""
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>

          {expense > budget && (
            <p className="budget-warning">
              ⚠️ Budget exceeded!
            </p>
          )}
        </>
      )}
    </div>
  );
}
