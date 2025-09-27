import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
}

interface BudgetState {
  income: number;
  expenses: Expense[];
  setIncome: (amount: number) => void;
  addExpense: (expense: Omit<Expense, "id">) => void;
  removeExpense: (id: string) => void;
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      income: 0,
      expenses: [],
      setIncome: (amount) => set({ income: amount }),
      addExpense: (expense) =>
        set((state) => ({
          expenses: [
            ...state.expenses,
            { id: crypto.randomUUID(), ...expense },
          ],
        })),
      removeExpense: (id) =>
        set((state) => ({
          expenses: state.expenses.filter((e) => e.id !== id),
        })),
    }),
    {
      name: "budget-storage", 
    }
  )
);
