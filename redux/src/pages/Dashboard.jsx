import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import SummaryCard from "../Components/SummaryCard";
import TransactionTable from "../Components/TransactionTable";
import Filters from "../Components/Filters";
import RoleSwitcher from "../Components/RoleSwitcher";
import Insights from "../Components/Insights";
import CustomLineChart from "../Components/Charts/LineChart";
import CustomPieChart from "../Components/Charts/PieChart";
import AddTransaction from "../Components/AddTransaction";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions
    ?.filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    ?.filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const expenseData = transactions?.filter(
    (t) => t.type === "expense"
  );

  return (
    <div className="max-w-7xl mx-auto p-4 space-y-6">
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        <h1 className="text-3xl font-bold text-gray-800">
          Finance Dashboard 💰
        </h1>
        <RoleSwitcher />
      </div>

      <AddTransaction />

      <div className="grid md:grid-cols-3 gap-4">
        <SummaryCard title="Balance" value={balance} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expense" value={expense} />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {transactions.length > 0 ? (
          <>
            <CustomLineChart data={transactions} />
            <CustomPieChart data={expenseData} />
          </>
        ) : (
          <div className="col-span-2 text-center text-gray-400 py-10">
            No data available for charts 📉
          </div>
        )}
      </div>

      <Filters />
      <TransactionTable />
      <Insights transactions={transactions} />
    </div>
  );
};

export default Dashboard;