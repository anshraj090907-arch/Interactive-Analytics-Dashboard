import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts";

const UserChart = ({ data }) => {
  return (
    <div className="bg-white p-5 rounded-xl shadow">
      <h2 className="font-bold mb-4">
        User Growth
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="users" fill="#10b981" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default UserChart;