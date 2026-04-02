import { useMemo, useState } from "react";

export function useFilteredTransactions(transactions) {
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("All");
  const [sortBy, setSortBy] = useState("date");
  const [sortDir, setSortDir] = useState("desc");

  const filtered = useMemo(() => {
    let result = [...transactions];

    if (search)
      result = result.filter(
        (t) =>
          t.description.toLowerCase().includes(search.toLowerCase()) ||
          t.category.toLowerCase().includes(search.toLowerCase())
      );

    if (filterType !== "all") result = result.filter((t) => t.type === filterType);

    if (filterCategory !== "All") result = result.filter((t) => t.category === filterCategory);

    result.sort((a, b) => {
      let cmp = 0;
      if (sortBy === "date") cmp = new Date(a.date) - new Date(b.date);
      else if (sortBy === "amount") cmp = a.amount - b.amount;
      else cmp = a.category.localeCompare(b.category);
      return sortDir === "asc" ? cmp : -cmp;
    });

    return result;
  }, [transactions, search, filterType, filterCategory, sortBy, sortDir]);

  const toggleSort = (col) => {
    if (sortBy === col) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortBy(col); setSortDir("desc"); }
  };

  return { filtered, search, setSearch, filterType, setFilterType, filterCategory, setFilterCategory, sortBy, sortDir, toggleSort };
}