import { useContext } from "react";
import { AppContext } from "../context/AppContext";

const Filters = () => {
  const { filter, setFilter, search, setSearch } = useContext(AppContext);

  return (
    <div className="flex flex-col md:flex-row gap-3 mb-4">
      <select
        className="px-4 py-2 rounded-lg border bg-white shadow-sm"
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option value="all">All</option>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="text"
        placeholder="Search..."
        className="px-4 py-2 rounded-lg border shadow-sm w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default Filters;