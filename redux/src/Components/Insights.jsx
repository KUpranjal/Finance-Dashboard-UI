const Insights = ({ transactions }) => {
  let income = 0;
  let expense = 0;

  const categoryMap = {};

  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else {
      expense += t.amount;
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const top = Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0];

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm space-y-2">
      <h2 className="font-semibold text-lg">Insights</h2>

      <p>💰 Savings: ₹{income - expense}</p>
      <p>📊 Total Expense: ₹{expense}</p>

      <p>
        🔥 Top Spending:{" "}
        {top ? `${top[0]} (₹${top[1]})` : "No Data"}
      </p>
    </div>
  );
};

export default Insights;