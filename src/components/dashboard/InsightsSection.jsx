import { formatCurrency } from "../../utils/formatters";

export default function InsightsSection({ stats }) {
  const { totalIncome, totalExpenses, balance, highestCategory, monthlyData } = stats;

  const savingsRate = totalIncome > 0
    ? ((balance / totalIncome) * 100).toFixed(1)
    : "0.0";

  const prev = monthlyData[monthlyData.length - 2];
  const curr = monthlyData[monthlyData.length - 1];
  const expenseDiff = curr && prev ? curr.expenses - prev.expenses : null;

  const tiles = [
    {
      emoji: "🏆",
      label: "Highest Spending Category",
      value: highestCategory ? highestCategory.name : "N/A",
      sub: highestCategory ? formatCurrency(highestCategory.value) + " spent" : "No data",
      valueColor: "#fbbf24",
    },
    {
      emoji: "📈",
      label: "Savings Rate",
      value: `${savingsRate}%`,
      sub: balance >= 0 ? "You're saving well!" : "Expenses exceed income",
      valueColor: balance >= 0 ? "#6ee7b7" : "#f87171",
    },
    {
      emoji: "📊",
      label: "Monthly Comparison",
      value: expenseDiff !== null
        ? `${expenseDiff >= 0 ? "+" : ""}${formatCurrency(expenseDiff)}`
        : "Not enough data",
      sub: expenseDiff !== null
        ? expenseDiff < 0 ? "Less spending than last month ✓" : "More spending than last month"
        : "Need 2+ months of data",
      valueColor: expenseDiff !== null && expenseDiff < 0 ? "#6ee7b7" : "#f87171",
    },
    {
      emoji: "💡",
      label: "Quick Tip",
      value: Number(savingsRate) >= 20 ? "Great savings discipline!" : "Aim to save 20%+ monthly",
      sub: "Personal finance insight",
      valueColor: "#93c5fd",
    },
  ];

  return (
    <div style={{
      background: "#131720",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 18,
      padding: "22px 22px 20px",
    }}>
      {/* Header */}
      <h3 style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 16, margin: "0 0 4px" }}>Insights</h3>
      <p style={{ color: "#64748b", fontSize: 12, margin: "0 0 20px" }}>Smart observations from your data</p>

      {/* 2×2 Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 14,
      }}>
        {tiles.map((tile, i) => (
          <div key={i} style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 14,
            padding: "16px 18px",
            transition: "border-color 0.2s",
          }}>
            {/* Label row */}
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 18, lineHeight: 1 }}>{tile.emoji}</span>
              <span style={{
                fontSize: 10, fontWeight: 700,
                textTransform: "uppercase", letterSpacing: "0.08em",
                color: "#64748b",
              }}>
                {tile.label}
              </span>
            </div>

            {/* Value */}
            <p style={{
              fontSize: 20, fontWeight: 800,
              color: tile.valueColor,
              margin: "0 0 4px",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}>
              {tile.value}
            </p>

            {/* Sub */}
            <p style={{ fontSize: 12, color: "#475569", margin: 0 }}>
              {tile.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}