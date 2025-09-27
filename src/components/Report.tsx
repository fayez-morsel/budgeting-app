import React from "react";
import { useBudgetStore } from "../store/store";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "medium",
  timeStyle: "short",
});

const Report: React.FC = () => {
  const { income, expenses } = useBudgetStore();
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );
  const balance = income - totalExpenses;
  const balanceTone = balance >= 0 ? "text-emerald-600" : "text-rose-600";

  return (
    <section className="space-y-6">
      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h2 className="text-xl font-semibold text-slate-900">Overview</h2>
        <p className="mt-1 text-sm text-slate-500">
          Keep an eye on how your cash flow changes as you add expenses.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-slate-50 p-4 text-center">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Income
            </dt>
            <dd className="mt-2 text-lg font-semibold text-slate-900">
              {currencyFormatter.format(income)}
            </dd>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-center">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Expenses
            </dt>
            <dd className="mt-2 text-lg font-semibold text-slate-900">
              {currencyFormatter.format(totalExpenses)}
            </dd>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 text-center">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Balance
            </dt>
            <dd className={`mt-2 text-lg font-semibold ${balanceTone}`}>
              {currencyFormatter.format(balance)}
            </dd>
          </div>
        </dl>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h3 className="text-lg font-semibold text-slate-900">Expense History</h3>
        <p className="mt-1 text-sm text-slate-500">
          Expenses appear in the order you logged them.
        </p>

        {expenses.length === 0 ? (
          <p className="mt-6 text-sm text-slate-500">
            No expenses recorded yet. Add an expense to see it listed here.
          </p>
        ) : (
          <ul className="mt-6 space-y-4">
            {expenses.map((expense) => (
              <li
                key={expense.id}
                className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {expense.description}
                  </p>
                  <p className="text-xs text-slate-500">
                    {dateFormatter.format(new Date(expense.date))}
                  </p>
                </div>

                <p className="text-base font-semibold text-slate-900">
                  {currencyFormatter.format(expense.amount)}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Report;
