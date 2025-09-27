import React from "react";
import IncomeForm from "./components/IncomeForm";
import ExpenseForm from "./components/ExpenseForm";
import Report from "./components/Report";

const App: React.FC = () => (
  <div className="min-h-screen bg-slate-100 text-slate-900">
    <div className="mx-auto flex max-w-5xl flex-col gap-10 px-4 py-12">
      <header className="text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
          Personal Finance Dashboard
        </p>
        <h1 className="mt-2 text-4xl font-bold">Budget Tracker</h1>
        <p className="mt-3 text-base text-slate-500">
          Record your income, log expenses, and watch your balance update in real time.
        </p>
      </header>

      <main className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div className="space-y-6">
          <IncomeForm />
          <ExpenseForm />
        </div>
        <Report />
      </main>
    </div>
  </div>
);

export default App;