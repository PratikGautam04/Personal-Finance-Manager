import { useState } from "react";

export default function TransactionForm({
  setTransactions,
  editTransaction,
  setEditTransaction,
  showToast
}) {
  const [form, setForm] = useState({
    amount: "",
    type: "income",
    category: "",
    date: "",
    account: localStorage.getItem("pf_default_account") || "Cash"
  });

  // load edit data (safe, no useEffect)
  if (editTransaction && form.id !== editTransaction.id) {
    setForm({
      id: editTransaction.id,
      amount: String(editTransaction.amount),
      type: editTransaction.type,
      category: editTransaction.category || "",
      date: editTransaction.date,
      account: editTransaction.account || "Cash"
    });
  }

  const handleSubmit = () => {
    const { amount, type, category, date, account } = form;

    // basic required fields
    if (!amount || !date) {
      showToast("Please fill all required fields", "error");
      return;
    }

    // category required only for expense
    if (type === "expense" && !category) {
      showToast("Please select expense category", "error");
      return;
    }

    const finalCategory =
      type === "income" ? "Salary" : category;

    if (editTransaction) {
      // UPDATE
      setTransactions(prev =>
        prev.map(t =>
          t.id === editTransaction.id
            ? {
                ...t,
                amount: Number(amount),
                type,
                category: finalCategory,
                date,
                account
              }
            : t
        )
      );
      showToast("Transaction updated", "success");
      setEditTransaction(null);
    } else {
      // ADD
      setTransactions(prev => [
        ...prev,
        {
          id: Date.now(),
          amount: Number(amount),
          type,
          category: finalCategory,
          date,
          account
        }
      ]);
      showToast("Transaction added", "success");
    }

    // reset form
    setForm({
      amount: "",
      type: "income",
      category: "",
      date: "",
      account: localStorage.getItem("pf_default_account") || "Cash"
    });
  };

  return (
    <div className="card">
      <h3>{editTransaction ? "Edit Transaction" : "Add Transaction"}</h3>

      {/* Amount */}
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={e =>
          setForm({ ...form, amount: e.target.value })
        }
      />

      {/* Account */}
      <select
        value={form.account}
        onChange={e =>
          setForm({ ...form, account: e.target.value })
        }
      >
        <option value="Cash">Cash</option>
        <option value="Bank">Bank</option>
        <option value="Wallet">Wallet</option>
      </select>

      {/* Type */}
      <select
        value={form.type}
        onChange={e =>
          setForm({
            ...form,
            type: e.target.value,
            category: ""
          })
        }
      >
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      {/* Category (only for expense) */}
      {form.type === "expense" && (
        <select
          value={form.category}
          onChange={e =>
            setForm({ ...form, category: e.target.value })
          }
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Rent">Rent</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Bills">Bills</option>
          <option value="Other">Other</option>
        </select>
      )}

      {/* Date */}
      <input
        type="date"
        value={form.date}
        onChange={e =>
          setForm({ ...form, date: e.target.value })
        }
      />

      <button onClick={handleSubmit}>
        {editTransaction ? "Update" : "Add"}
      </button>

      {editTransaction && (
        <button
          style={{ marginTop: "10px", background: "#9ca3af" }}
          onClick={() => {
            setEditTransaction(null);
            setForm({
              amount: "",
              type: "income",
              category: "",
              date: "",
              account:
                localStorage.getItem("pf_default_account") ||
                "Cash"
            });
          }}
        >
          Cancel Edit
        </button>
      )}
    </div>
  );
}
