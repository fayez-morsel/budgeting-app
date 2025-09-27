import React, { useState } from "react";
import { useBudgetStore } from "../store/store";

const ExpenseForm: React.FC = () => {
  const addExpense = useBudgetStore((state) => state.addExpense);
  const [form, setForm] = useState({ description: "", amount: "" });

  const isValidEntry =
    form.description.trim().length > 0 &&
    form.amount.trim().length > 0 &&
    !Number.isNaN(Number(form.amount));

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEntry) {
      return;
    }

    addExpense({
      description: form.description.trim(),
      amount: Number(form.amount),
      date: new Date().toISOString(),
    });

    setForm({ description: "", amount: "" });
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-lg font-semibold text-slate-900">Log an Expense</h2>
      <p className="mt-1 text-sm text-slate-500">
        Capture what you spent and we will keep the running balance up to date.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="expense-description"
          >
            Description
          </label>
          <input
            id="expense-description"
            name="description"
            type="text"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Groceries, transport"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            className="text-sm font-medium text-slate-700"
            htmlFor="expense-amount"
          >
            Amount
          </label>
          <input
            id="expense-amount"
            name="amount"
            type="number"
            min="0"
            step="0.01"
            value={form.amount}
            onChange={handleChange}
            placeholder="e.g. 42.75"
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
          />
        </div>

        <button
          type="submit"
          disabled={!isValidEntry}
          className="inline-flex justify-center rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Add expense
        </button>
      </form>
    </section>
  );
};

export default ExpenseForm;