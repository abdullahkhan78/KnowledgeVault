import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#6366f1", "#8b5cf6", "#22d3ee", "#22c55e", "#f59e0b", "#ef4444", "#ec4899", "#14b8a6"];

const ChartCard = ({ title, children }) => (
  <div className="glass-card p-5">
    <h3 className="text-sm font-semibold text-white font-mono mb-4">{title}</h3>
    {children}
  </div>
);

const AnalyticsCharts = ({ data }) => {
  if (!data) return null;
  const { userGrowth, downloadTrend, categoryDistribution, planDistribution } = data;

  const tooltipStyle = {
    backgroundColor: "#17171f",
    border: "1px solid #26262f",
    borderRadius: 8,
    color: "#e4e4e7",
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="📈 User Growth (Last 30 Days)">
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={userGrowth}>
              <CartesianGrid strokeDasharray="3 3" stroke="#26262f" />
              <XAxis dataKey="_id" stroke="#9ca3af" fontSize={11} />
              <YAxis stroke="#9ca3af" fontSize={11} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Line type="monotone" dataKey="count" stroke="#6366f1" strokeWidth={2} dot={{ fill: "#6366f1", r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="⬇️ Download Trend (Last 30 Days)">
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={downloadTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#26262f" />
              <XAxis dataKey="_id" stroke="#9ca3af" fontSize={11} />
              <YAxis stroke="#9ca3af" fontSize={11} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="count" fill="#22d3ee" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="📁 Books by Category">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={categoryDistribution} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={(entry) => entry.name}>
                {categoryDistribution?.map((entry, i) => (
                  <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="⭐ Plan Distribution">
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={planDistribution} dataKey="count" nameKey="_id" cx="50%" cy="50%" outerRadius={90} label={(entry) => entry._id}>
                {planDistribution?.map((entry, i) => (
                  <Cell key={entry._id} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af" }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};

export default AnalyticsCharts;
