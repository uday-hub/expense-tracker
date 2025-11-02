import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTransaction } from "./transactionsSlice";

export default function TransactionForm({ onAdded }) {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    type: "expense",
    amount: "",
    description: "",
    category: "",
    date: new Date().toISOString().slice(0, 10),
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handle = (e) => {
    const { name, value } = e.target;

    if (name === "amount") {
      if (/^\d*$/.test(value)) {
        setForm({ ...form, amount: value });
      }
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!form.amount || !form.category)
      return setError("Amount and Category are required.");

    if (!/^\d+$/.test(form.amount) || Number(form.amount) <= 0) {
      return setError("Amount must be a positive integer.");
    }

    setLoading(true);
    try {
      await dispatch(
        addTransaction({
          ...form,
          amount: Number(form.amount),
          date: new Date(form.date),
        })
      ).unwrap();

      setForm({
        type: "expense",
        amount: "",
        description: "",
        category: "",
        date: new Date().toISOString().slice(0, 10),
      });

      if (onAdded) onAdded();
    } catch (err) {
      setError(err.message || "Failed to save transaction");
    }
    setLoading(false);
  };

  return (
    <form className="bg-white p-4 rounded shadow mb-4" onSubmit={submit}>
      <div className="grid grid-cols-2 gap-2">
        <select
          name="type"
          value={form.type}
          onChange={handle}
          className="p-2 border rounded"
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          name="amount"
          value={form.amount}
          onChange={handle}
          placeholder="Amount*"
          className="p-2 border rounded"
          inputMode="numeric"
          maxLength={15}
        />

        <input
          name="category"
          value={form.category}
          onChange={handle}
          placeholder="Category*"
          className="p-2 border rounded"
        />

        <input
          name="date"
          value={form.date}
          onChange={handle}
          type="date"
          className="p-2 border rounded"
        />

        <input
          name="description"
          value={form.description}
          onChange={handle}
          placeholder="Description (optional)"
          className="p-2 border rounded col-span-2"
        />
      </div>

      {error && <div className="text-red-500 mt-2">{error}</div>}

      <button
        type="submit"
        className="mt-3 px-6 py-1 bg-blue-600 text-white rounded"
        disabled={loading}
      >
        {loading ? "Saving..." : "Add"}
      </button>
    </form>
  );
}
