const SummaryCard = ({ title, value }) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100">
      <h3 className="text-gray-500 text-sm">{title}</h3>
      <p className="text-3xl font-semibold mt-2">₹{value}</p>
    </div>
  );
};

export default SummaryCard;