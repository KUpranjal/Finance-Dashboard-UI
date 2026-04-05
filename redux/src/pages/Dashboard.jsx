import { useContext } from "react";
import { AppContext } from "../context/AppContext";

import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import Filters from "../components/Filters";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";
import CustomLineChart from "../components/Charts/LineChart";
import CustomPieChart from "../components/Charts/PieChart";
import AddTransaction from "../components/AddTransaction";

const Dashboard = () => {
  const { transactions } = useContext(AppContext);

  // Safe calculations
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
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-3">
        <h1 className="text-3xl font-bold text-gray-800">
          Finance Dashboard 💰
        </h1>
        <RoleSwitcher />
      </div>

      {/* Add Transaction */}
      <AddTransaction />

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-4">
        <SummaryCard title="Balance" value={balance} />
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expense" value={expense} />
      </div>

      {/* Charts */}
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

      {/* Filters */}
      <Filters />

      {/* Table */}
      <TransactionTable />

      {/* Insights */}
      <Insights transactions={transactions} />
    </div>
  );
};

export default Dashboard;