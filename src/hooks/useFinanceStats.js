import { useMemo } from "react";
import { CATEGORY_COLORS } from "../utils/constants";

export function useFinanceStats(transactions) {
  return useMemo(() => {
    const totalIncome = transactions
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);

    const totalExpenses = transactions
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    // Spending by category
    const categoryMap = {};
    transactions
      .filter((t) => t.type === "expense")
      .forEach((t) => {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      });

    const categoryData = Object.entries(categoryMap)
      .sort((a, b) => b[1] - a[1])
      .map(([name, value]) => ({ name, value, fill: CATEGORY_COLORS[name] || "#94a3b8" }));

    const highestCategory = categoryData[0];

    // Monthly income vs expense
    const monthlyMap = {};
    transactions.forEach((t) => {
      const month = new Date(t.date).toLocaleString("en-IN", { month: "short", year: "2-digit" });
      if (!monthlyMap[month]) monthlyMap[month] = { month, income: 0, expenses: 0 };
      if (t.type === "income") monthlyMap[month].income += t.amount;
      else monthlyMap[month].expenses += t.amount;
    });

    const monthlyData = Object.values(monthlyMap).sort(
      (a, b) => new Date("01 " + a.month) - new Date("01 " + b.month)
    );

    return { totalIncome, totalExpenses, balance, categoryData, highestCategory, monthlyData };
  }, [transactions]);
}