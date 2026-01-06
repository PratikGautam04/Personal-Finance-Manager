import {
  BarChart,
  Bar,
  XAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend
} from "recharts";

const COLORS = ["#22c55e", "#ef4444", "#3b82f6", "#f59e0b", "#8b5cf6"];

export default function Charts({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const barData = [
    { name: "Income", value: income },
    { name: "Expense", value: expense }
  ];

  const expenseByCategory = transactions
    .filter(t => t.type === "expense")
    .reduce((acc, curr) => {
      const found = acc.find(c => c.name === curr.category);
      if (found) {
        found.value += curr.amount;
      } else {
        acc.push({ name: curr.category, value: curr.amount });
      }
      return acc;
    }, []);

  if (transactions.length === 0) {
    return <p style={{ marginTop: "20px" }}>Add transactions to see charts</p>;
  }

  return (
    <div className="charts">
      {/* Bar Chart */}
      <div className="card">
        <h3>Income vs Expense</h3>
        <BarChart width={300} height={250} data={barData}>
          <XAxis dataKey="name" />
          <Tooltip />
          <Bar dataKey="value" fill="#3b82f6" />
        </BarChart>
      </div>

      {/* Pie Chart */}
      <div className="card">
        <h3>Expense by Category</h3>
        <PieChart width={300} height={250}>
          <Pie
            data={expenseByCategory}
            dataKey="value"
            outerRadius={80}
            label
          >
            {expenseByCategory.map((_, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}
