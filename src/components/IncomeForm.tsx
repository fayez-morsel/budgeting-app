import React, { useState } from "react";
import { useBudgetStore } from "../store/store";

const IncomeForm: React.FC = () => {
  const { income, setIncome } = useBudgetStore();
  const [value, setValue] = useState(() => (income === 0 ? "" : income.toString()));

  const isValidEntry = value.trim().length > 0 && !Number.isNaN(Number(value));

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEntry) {
      return;
    }

    const parsedAmount = Number(value);
    setIncome(parsedAmount);
    setValue(parsedAmount.toString());
  };

  return (
    <section className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <h2 className="text-lg font-semibold text-slate-900">Monthly Income</h2>
      <p className="mt-1 text-sm text-slate-500">
        Enter the income you expect to receive this month.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3">
        <label
          className="text-sm font-medium text-slate-700"
          htmlFor="income-input"
        >
          Income amount
        </label>
        <input
          id="income-input"
          type="number"
          min="0"
          step="0.01"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="e.g. 2500"
          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-base outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-200"
        />
        <button
          type="submit"
          disabled={!isValidEntry}
          className="inline-flex justify-center rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-60"
        >
          Save income
        </button>
      </form>
    </section>
  );
};

export default IncomeForm;