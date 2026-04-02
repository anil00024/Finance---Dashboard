import { useState } from "react";
import Badge from "../common/Badge";
import { formatCurrency, formatDate } from "../../utils/formatters";
import { CATEGORIES, ROLES } from "../../utils/constants";

const inputBase = {
  padding: "9px 13px",
  borderRadius: 10,
  fontSize: 13,
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "#f1f5f9",
  outline: "none",
  fontFamily: "inherit",
  height: 38,
};

const selectBase = {
  ...inputBase,
  background: "#1a1f2e",
  paddingRight: 32,
  cursor: "pointer",
  appearance: "none",
  WebkitAppearance: "none",
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 10px center",
};

const thBase = {
  textAlign: "left",
  padding: "12px 16px",
  fontSize: 11,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "#64748b",
  whiteSpace: "nowrap",
  borderBottom: "1px solid rgba(255,255,255,0.06)",
  background: "rgba(255,255,255,0.02)",
  userSelect: "none",
};

export default function TransactionTable({ hook, role, onAdd, onEdit, onDelete }) {
  const {
    filtered, search, setSearch,
    filterType, setFilterType,
    filterCategory, setFilterCategory,
    sortBy, sortDir, toggleSort,
  } = hook;

  const [hoveredRow, setHoveredRow] = useState(null);

  const SortIcon = ({ col }) => (
    <span style={{ opacity: sortBy === col ? 0.9 : 0.35, fontSize: 10, marginLeft: 4 }}>
      {sortBy === col ? (sortDir === "asc" ? "↑" : "↓") : "↕"}
    </span>
  );

  return (
    <div style={{
      background: "#131720",
      border: "1px solid rgba(255,255,255,0.07)",
      borderRadius: 18,
      padding: "22px 22px 16px",
      overflow: "hidden",
    }}>

      {/* ── Header row ── */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 18,
        flexWrap: "wrap",
        gap: 12,
      }}>
        <div>
          <h3 style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 16, margin: 0 }}>Transactions</h3>
          <p style={{ color: "#64748b", fontSize: 12, marginTop: 3 }}>{filtered.length} records found</p>
        </div>

        {role === ROLES.ADMIN && (
          <button onClick={onAdd} style={{
            display: "flex", alignItems: "center", gap: 6,
            padding: "9px 18px", borderRadius: 10, border: "none",
            background: "#3b82f6", color: "#fff",
            fontSize: 13, fontWeight: 600, cursor: "pointer",
            boxShadow: "0 2px 12px rgba(59,130,246,0.35)",
            whiteSpace: "nowrap",
          }}>
            + Add Transaction
          </button>
        )}
      </div>

      {/* ── Filter row — all in one line ── */}
      <div style={{
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        marginBottom: 18,
        alignItems: "center",
      }}>
        {/* Search */}
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍  Search transactions..."
          style={{ ...inputBase, flex: "1 1 200px", minWidth: 180 }}
        />

        {/* Type filter */}
        <div style={{ position: "relative" }}>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            style={{ ...selectBase, minWidth: 130 }}
          >
            <option value="all">All Types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>

        {/* Category filter */}
        <div style={{ position: "relative" }}>
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            style={{ ...selectBase, minWidth: 140 }}
          >
            {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* ── Table ── */}
      <div style={{
        overflowX: "auto",
        borderRadius: 12,
        border: "1px solid rgba(255,255,255,0.06)",
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
          <thead>
            <tr>
              <th style={{ ...thBase, cursor: "pointer" }} onClick={() => toggleSort("date")}>
                Date <SortIcon col="date" />
              </th>
              <th style={thBase}>Description</th>
              <th style={{ ...thBase, cursor: "pointer" }} onClick={() => toggleSort("category")}>
                Category <SortIcon col="category" />
              </th>
              <th style={thBase}>Type</th>
              <th style={{ ...thBase, textAlign: "right", cursor: "pointer" }} onClick={() => toggleSort("amount")}>
                Amount <SortIcon col="amount" />
              </th>
              {role === ROLES.ADMIN && (
                <th style={{ ...thBase, textAlign: "center" }}>Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={role === ROLES.ADMIN ? 6 : 5}
                  style={{ textAlign: "center", padding: "52px 16px", color: "#334155", fontSize: 14 }}
                >
                  <div style={{ fontSize: 32, marginBottom: 10, opacity: 0.4 }}>📭</div>
                  No transactions found
                </td>
              </tr>
            ) : (
              filtered.map((t) => {
                const isHovered = hoveredRow === t.id;
                return (
                  <tr
                    key={t.id}
                    onMouseEnter={() => setHoveredRow(t.id)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.04)",
                      background: isHovered ? "rgba(255,255,255,0.03)" : "transparent",
                      transition: "background 0.15s",
                    }}
                  >
                    {/* Date */}
                    <td style={{ padding: "13px 16px", color: "#94a3b8", whiteSpace: "nowrap", fontSize: 12 }}>
                      {formatDate(t.date)}
                    </td>

                    {/* Description */}
                    <td style={{ padding: "13px 16px", color: "#e2e8f0", maxWidth: 200 }}>
                      {t.description}
                    </td>

                    {/* Category */}
                    <td style={{ padding: "13px 16px" }}>
                      <span style={{
                        padding: "3px 10px", borderRadius: 6,
                        background: "rgba(255,255,255,0.06)",
                        color: "#94a3b8", fontSize: 12, fontWeight: 500,
                      }}>
                        {t.category}
                      </span>
                    </td>

                    {/* Type badge */}
                    <td style={{ padding: "13px 16px" }}>
                      <Badge type={t.type} />
                    </td>

                    {/* Amount */}
                    <td style={{
                      padding: "13px 16px", textAlign: "right",
                      fontWeight: 700, fontSize: 14,
                      fontVariantNumeric: "tabular-nums",
                      color: t.type === "income" ? "#6ee7b7" : "#f87171",
                    }}>
                      {t.type === "income" ? "+" : "−"}{formatCurrency(t.amount)}
                    </td>

                    {/* Admin actions */}
                    {role === ROLES.ADMIN && (
                      <td style={{ padding: "13px 16px", textAlign: "center" }}>
                        <div style={{
                          display: "flex", justifyContent: "center", gap: 10,
                          opacity: isHovered ? 1 : 0,
                          transition: "opacity 0.15s",
                        }}>
                          <button
                            onClick={() => onEdit(t)}
                            style={{
                              background: "rgba(96,165,250,0.12)",
                              border: "1px solid rgba(96,165,250,0.25)",
                              color: "#60a5fa", fontSize: 11, fontWeight: 600,
                              cursor: "pointer", borderRadius: 6, padding: "3px 10px",
                            }}
                          >Edit</button>
                          <button
                            onClick={() => onDelete(t.id)}
                            style={{
                              background: "rgba(248,113,113,0.12)",
                              border: "1px solid rgba(248,113,113,0.25)",
                              color: "#f87171", fontSize: 11, fontWeight: 600,
                              cursor: "pointer", borderRadius: 6, padding: "3px 10px",
                            }}
                          >Delete</button>
                        </div>
                      </td>
                    )}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Row count footer */}
      {filtered.length > 0 && (
        <div style={{
          marginTop: 12, textAlign: "right",
          fontSize: 11, color: "#475569",
        }}>
          Showing {filtered.length} of {filtered.length} transactions
        </div>
      )}
    </div>
  );
}