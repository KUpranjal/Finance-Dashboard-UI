import { PieChart, Pie, Tooltip } from "recharts";

const CustomPieChart = ({ data }) => {
  return (
    <PieChart width={300} height={250}>
      <Pie data={data} dataKey="amount" nameKey="category" />
      <Tooltip />
    </PieChart>
  );
};

export default CustomPieChart;