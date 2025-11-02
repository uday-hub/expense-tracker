import React, { useState, useMemo, useEffect } from "react";
import { useDispatch } from "react-redux";
import { removeTransaction } from "./transactionsSlice";

export default function TransactionList({ items, loading, onRefresh }) {
  const dispatch = useDispatch();
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");
  const [highlightId, setHighlightId] = useState(null);

  useEffect(() => {
    if (items.length > 0) {
      const latest = [...items].sort(
        (a, b) =>
          new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)
      )[0];
      setHighlightId(latest?._id);
      const timer = setTimeout(() => setHighlightId(null), 1000);
      return () => clearTimeout(timer);
    }
  }, [items]);

  const del = async (id) => {
    if (!confirm("Delete this transaction?")) return;
    await dispatch(removeTransaction(id)).unwrap();
    if (onRefresh) onRefresh();
  };

  const filteredItems = useMemo(() => {
    const filtered = items.filter((tx) => {
      const matchType = type ? tx.type === type : true;
      const matchCategory = category
        ? tx.category.toLowerCase().includes(category.toLowerCase())
        : true;
      const matchDate = date
        ? new Date(tx.date).toISOString().slice(0, 10) === date
        : true;
      return matchType && matchCategory && matchDate;
    });

    return filtered.sort(
      (a, b) =>
        new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date)
    );
  }, [items, type, category, date]);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="bg-white rounded shadow p-4">
      <h2 className="font-semibold mb-2">Transactions</h2>

      <div className="flex flex-wrap gap-3 mb-4">
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          type="text"
          placeholder="Filter by Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 rounded"
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="border p-2 rounded"
        />

        {(type || category || date) && (
          <button
            onClick={() => {
              setType("");
              setCategory("");
              setDate("");
            }}
            className="bg-gray-200 px-3 py-1 rounded text-sm"
          >
            Clear Filters
          </button>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <div>No transactions found</div>
      ) : (
        <div
          className={`${
            filteredItems.length > 5 ? "max-h-64 overflow-y-auto" : ""
          } min-h-40`}
        >
          <ul>
            {filteredItems.map((tx) => (
              <li
                key={tx._id}
                className={`flex justify-between p-2 border-b transition-all duration-500 ${
                  highlightId === tx._id ? "bg-green-100" : "hover:bg-gray-50"
                }`}
              >
                <div>
                  <div className="font-medium">
                    {tx.category} — {tx.description}
                  </div>
                  <div className="text-sm text-gray-600">
                    {new Date(tx.date).toLocaleDateString()}
                  </div>
                </div>
                <div className="text-right">
                  <div
                    className={`font-semibold ${
                      tx.type === "income" ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    ₹{tx.amount}
                  </div>
                  <div className="mt-1">
                    <button
                      onClick={() => del(tx._id)}
                      className="text-sm text-red-500"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
