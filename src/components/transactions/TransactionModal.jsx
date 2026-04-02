import { useState } from "react";
import { CATEGORIES } from "../../utils/constants";

const empty = { date: "", amount: "", category: "Food", type: "expense", description: "" };

export default function TransactionModal({ onClose, onSave, initial }) {
  const [form, setForm] = useState(initial || empty);

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const handleSubmit = () => {
    if (!form.date || !form.amount || !form.description) return alert("Fill all fields");
    onSave({ ...form, amount: Number(form.amount), id: initial?.id || Date.now() });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-[#131720] border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-white font-bold text-lg">{initial ? "Edit" : "Add"} Transaction</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-white text-xl">✕</button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-slate-400 text-xs mb-1 block">Date</label>
            <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500" />
          </div>

          <div>
            <label className="text-slate-400 text-xs mb-1 block">Description</label>
            <input type="text" value={form.description} onChange={(e) => set("description", e.target.value)}
              placeholder="e.g. Grocery shopping"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-slate-400 text-xs mb-1 block">Amount (₹)</label>
              <input type="number" value={form.amount} onChange={(e) => set("amount", e.target.value)}
                placeholder="0"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500" />
            </div>
            <div>
              <label className="text-slate-400 text-xs mb-1 block">Type</label>
              <select value={form.type} onChange={(e) => set("type", e.target.value)}
                className="w-full bg-[#1a1f2e] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500">
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-slate-400 text-xs mb-1 block">Category</label>
            <select value={form.category} onChange={(e) => set("category", e.target.value)}
              className="w-full bg-[#1a1f2e] border border-white/10 rounded-xl px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500">
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onClose}
            className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-400 text-sm hover:bg-white/5 transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit}
            className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors">
            {initial ? "Update" : "Add Transaction"}
          </button>
        </div>
      </div>
    </div>
  );
}