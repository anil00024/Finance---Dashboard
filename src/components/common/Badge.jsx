export default function Badge({ type }) {
  const styles = {
    income: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
    expense: "bg-rose-500/15 text-rose-400 border border-rose-500/30",
  };
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold uppercase tracking-wider ${styles[type]}`}>
      {type}
    </span>
  );
}