import { formatCurrency } from "../../utils/formatters";

const themes = {
  blue: {
    bg: "linear-gradient(135deg, rgba(59,130,246,0.2) 0%, rgba(59,130,246,0.05) 100%)",
    border: "rgba(59,130,246,0.28)",
    iconBg: "rgba(59,130,246,0.18)",
    iconColor: "#93c5fd",
    labelColor: "#7dd3fc",
  },
  green: {
    bg: "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(16,185,129,0.05) 100%)",
    border: "rgba(16,185,129,0.28)",
    iconBg: "rgba(16,185,129,0.18)",
    iconColor: "#6ee7b7",
    labelColor: "#6ee7b7",
  },
  red: {
    bg: "linear-gradient(135deg, rgba(239,68,68,0.2) 0%, rgba(239,68,68,0.05) 100%)",
    border: "rgba(239,68,68,0.28)",
    iconBg: "rgba(239,68,68,0.18)",
    iconColor: "#fca5a5",
    labelColor: "#fca5a5",
  },
};

export default function SummaryCard({ title, amount, icon, accent, subtitle }) {
  const t = themes[accent] || themes.blue;

  return (
    <div style={{
      background: t.bg,
      border: `1px solid ${t.border}`,
      borderRadius: 18,
      padding: "20px 22px",
      position: "relative",
      overflow: "hidden",
      minWidth: 0,               /* prevents flex/grid overflow */
    }}>
      {/* Subtle shine */}
      <div style={{
        position: "absolute", top: 0, right: 0,
        width: 120, height: 120, borderRadius: "50%",
        background: "radial-gradient(circle, rgba(255,255,255,0.04) 0%, transparent 70%)",
        transform: "translate(30%, -30%)",
        pointerEvents: "none",
      }} />

      {/* Top row: label + icon */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <p style={{
          fontSize: 11, fontWeight: 700,
          textTransform: "uppercase", letterSpacing: "0.09em",
          color: t.labelColor, margin: 0,
        }}>
          {title}
        </p>
        <span style={{
          fontSize: 20, padding: "7px 8px",
          borderRadius: 10, background: t.iconBg,
          lineHeight: 1, display: "inline-flex",
        }}>
          {icon}
        </span>
      </div>

      {/* Amount */}
      <p style={{
        fontSize: 28, fontWeight: 800,
        color: "#f1f5f9", margin: 0,
        letterSpacing: "-0.03em",
        fontVariantNumeric: "tabular-nums",
        lineHeight: 1.1,
      }}>
        {formatCurrency(amount)}
      </p>

      {/* Subtitle */}
      {subtitle && (
        <p style={{ fontSize: 12, color: "#475569", marginTop: 6, margin: "6px 0 0" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}