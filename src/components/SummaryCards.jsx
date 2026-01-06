export default function SummaryCards({ income, expense, balance }) {
  return (
    <div className="cards">
      <div className="card income">
        <h4>Income</h4>
        <p>₹{income}</p>
      </div>

      <div className="card expense">
        <h4>Expense</h4>
        <p>₹{expense}</p>
      </div>

      <div className="card balance">
        <h4>Balance</h4>
        <p>₹{balance}</p>
      </div>
    </div>
  );
}
