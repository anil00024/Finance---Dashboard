import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend,
} from "recharts";
import CustomTooltip from "../common/CustomTooltip";

const cardStyle = {
  background: "#131720",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 18,
  padding: "22px 22px 16px",
  minWidth: 0,
};

export default function ChartsSection({ monthlyData, categoryData }) {
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
      gap: 20,
    }}>

      {/* ── Balance Trend (Bar) ── */}
      <div style={cardStyle}>
        <h3 style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 15, margin: "0 0 3px" }}>
          Balance Trend
        </h3>
        <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 18px" }}>
          Monthly income vs expenses
        </p>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart
            data={monthlyData}
            barGap={6}
            barCategoryGap="35%"
            margin={{ top: 4, right: 8, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#1e2535" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: "#64748b", fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => `₹${v / 1000}k`}
              width={44}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
            <Bar dataKey="income"   name="Income"   fill="#6ee7b7" radius={[5, 5, 0, 0]} />
            <Bar dataKey="expenses" name="Expenses" fill="#f87171" radius={[5, 5, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* ── Spending Breakdown (Donut) ── */}
      <div style={cardStyle}>
        <h3 style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 15, margin: "0 0 3px" }}>
          Spending Breakdown
        </h3>
        <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 18px" }}>
          Expenses by category
        </p>
        <ResponsiveContainer width="100%" height={230}>
          <PieChart margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Pie
              data={categoryData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              outerRadius={85}
              innerRadius={46}
              paddingAngle={2}
            >
              {categoryData.map((entry, i) => (
                <Cell key={i} fill={entry.fill} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
              formatter={(v) => (
                <span style={{ color: "#94a3b8" }}>{v}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}