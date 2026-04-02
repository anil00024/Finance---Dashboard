import { ROLES } from "../../utils/constants";

export default function Header({ role, setRole }) {
  return (
    <header style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 32px",
      height: 64,
      borderBottom: "1px solid rgba(255,255,255,0.07)",
      backgroundColor: "rgba(13,17,23,0.97)",
      backdropFilter: "blur(16px)",
      WebkitBackdropFilter: "blur(16px)",
      position: "sticky",
      top: 0,
      zIndex: 50,
      gap: 16,
    }}>

      {/* ── Logo ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexShrink: 0 }}>
        <div style={{
          width: 38, height: 38, borderRadius: 11,
          background: "linear-gradient(135deg, #3b82f6 0%, #10b981 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontWeight: 900, fontSize: 17, color: "#fff",
          boxShadow: "0 2px 12px rgba(59,130,246,0.4)",
          flexShrink: 0,
        }}>₹</div>
        <div>
          <div style={{ fontWeight: 800, fontSize: 16, color: "#f1f5f9", lineHeight: 1.2, letterSpacing: "-0.01em" }}>
            FinanceTrack
          </div>
          <div style={{ fontSize: 11, color: "#64748b", lineHeight: 1 }}>Personal Dashboard</div>
        </div>
      </div>

      {/* ── Right controls ── */}
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>

        {/* Role label */}
        <span style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>Role:</span>

        {/* Toggle */}
        <div style={{
          display: "flex",
          gap: 4,
          padding: 4,
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 11,
        }}>
          {Object.values(ROLES).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              style={{
                padding: "6px 16px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 600,
                textTransform: "capitalize",
                cursor: "pointer",
                border: "none",
                transition: "all 0.18s ease",
                background: role === r ? "#3b82f6" : "transparent",
                color: role === r ? "#fff" : "#94a3b8",
                boxShadow: role === r ? "0 2px 10px rgba(59,130,246,0.45)" : "none",
              }}
            >
              {r}
            </button>
          ))}
        </div>

        {/* Avatar */}
        <div style={{
          width: 34, height: 34, borderRadius: "50%",
          background: role === ROLES.ADMIN
            ? "linear-gradient(135deg, #8b5cf6, #ec4899)"
            : "linear-gradient(135deg, #0ea5e9, #6366f1)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 13, fontWeight: 800, color: "#fff",
          boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
          flexShrink: 0,
          transition: "background 0.3s",
        }}>
          {role === ROLES.ADMIN ? "A" : "V"}
        </div>

      </div>
    </header>
  );
}