import { useState } from "react";
import Header from "./components/layout/Header";
import FinanceDashboard from "./pages/FinanceDashboard";
import { TRANSACTIONS } from "./data/transactions";
import { ROLES } from "./utils/constants";

export default function App() {
  const [role, setRole] = useState(ROLES.VIEWER);
  const [transactions, setTransactions] = useState(TRANSACTIONS);

  return (
    <div className="min-h-screen bg-[#0d1117] text-white">
      <Header role={role} setRole={setRole} />
      <FinanceDashboard
        role={role}
        transactions={transactions}
        setTransactions={setTransactions}
      />
    </div>
  );
}