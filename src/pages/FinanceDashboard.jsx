import { useState } from "react";
import SummaryCard from "../components/dashboard/SummaryCard";
import ChartsSection from "../components/dashboard/ChartsSection";
import InsightsSection from "../components/dashboard/InsightsSection";
import TransactionTable from "../components/transactions/TransactionTable";
import TransactionModal from "../components/transactions/TransactionModal";
import { useFinanceStats } from "../hooks/useFinanceStats";
import { useFilteredTransactions } from "../hooks/useFilteredTransactions";
import { ROLES } from "../utils/constants";

export default function FinanceDashboard({ role, transactions, setTransactions }) {
  const [modal, setModal] = useState(null);

  const stats = useFinanceStats(transactions);
  const filterHook = useFilteredTransactions(transactions);

  const handleSave = (t) => {
    setTransactions((prev) => {
      const exists = prev.find((x) => x.id === t.id);
      return exists ? prev.map((x) => (x.id === t.id ? t : x)) : [t, ...prev];
    });
  };

  const handleDelete = (id) =>
    setTransactions((prev) => prev.filter((t) => t.id !== id));

  return (
    <div style={{ padding: "28px 32px", maxWidth: 1280, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
      {/* Summary Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 16 }}>
        <SummaryCard title="Total Balance"  amount={stats.balance}        icon="💰" accent="blue"  subtitle="Income minus expenses" />
        <SummaryCard title="Total Income"   amount={stats.totalIncome}    icon="📥" accent="green" subtitle="All income sources" />
        <SummaryCard title="Total Expenses" amount={stats.totalExpenses}  icon="📤" accent="red"   subtitle="All spending" />
      </div>

      {/* Charts */}
      <ChartsSection monthlyData={stats.monthlyData} categoryData={stats.categoryData} />

      {/* Insights */}
      <InsightsSection stats={stats} />

      {/* Transactions */}
      <TransactionTable
        hook={filterHook}
        role={role}
        onAdd={() => setModal("add")}
        onEdit={(t) => setModal(t)}
        onDelete={handleDelete}
      />

      {/* Modal */}
      {modal && (
        <TransactionModal
          onClose={() => setModal(null)}
          onSave={handleSave}
          initial={modal === "add" ? null : modal}
        />
      )}
    </div>
  );
}