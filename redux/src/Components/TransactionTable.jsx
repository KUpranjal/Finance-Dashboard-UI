import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const TransactionTable = () => {
  const { transactions, setTransactions, filter, search, role } =
    useContext(AppContext);

  const [sortOrder, setSortOrder] = useState("desc");

  const handleDelete = (id) => {
    if (role !== "admin") return;
    const updated = transactions.filter((t) => t.id !== id);
    setTransactions(updated);
  };

  const filtered = transactions
    .filter((t) => (filter === "all" ? true : t.type === filter))
    .filter((t) =>
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortOrder === "asc" ? a.amount - b.amount : b.amount - a.amount
    );

  return (
    <div>
      {/* Sorting */}
      <div className="flex justify-end mb-2">
        <select
          className="px-3 py-1 border rounded"
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="desc">Sort: High → Low</option>
          <option value="asc">Sort: Low → High</option>
        </select>
      </div>

      <table className="w-full bg-white rounded-2xl shadow-sm overflow-hidden">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-left">Date</th>
            <th className="p-3 text-left">Amount</th>
            <th className="p-3 text-left">Category</th>
            <th className="p-3 text-left">Type</th>
            {role === "admin" && <th className="p-3">Action</th>}
          </tr>
        </thead>

        <tbody>
          {filtered.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center p-4">
                No Data Found
              </td>
            </tr>
          ) : (
            filtered.map((t) => (
              <tr key={t.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{t.date}</td>
                <td className="p-3 font-medium">₹{t.amount}</td>
                <td className="p-3">{t.category}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      t.type === "income"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {t.type}
                  </span>
                </td>

                {role === "admin" && (
                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="text-red-500 hover:underline"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;