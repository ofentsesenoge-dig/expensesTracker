import React, { useState, useEffect } from 'react';
import { Expense, ExpenseInput } from './types/expense';
import { loadExpenses, saveExpenses } from './utils/storage';
import { exportCSV, importCSV } from './utils/exportImport';
import { ExpenseForm } from './components/ExpensesForm';
import { ExpenseList } from './components/ExpensesList';
import { ExpenseSummary } from './components/ExpensesSummary';
import { ExpenseChart } from './components/ExpenseChart';
import { ThemeToggle } from './components/ThemeToogle';
import toast, { Toaster } from 'react-hot-toast';

const App: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [editing, setEditing] = useState<Expense | null>(null);

  useEffect(() => {
    setExpenses(loadExpenses());
  }, []);

  useEffect(() => {
    saveExpenses(expenses);
  }, [expenses]);

  const addExpense = (input: ExpenseInput) => {
    const newExpense: Expense = { ...input, id: crypto.randomUUID() };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
    toast.success('Expense deleted');
  };

  const editExpense = (id: string, data: ExpenseInput) => {
    setExpenses(prev => prev.map(e => e.id === id ? { ...e, ...data } : e));
    setEditing(null);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const data = await importCSV(file);
      const newExpenses = data.map((row: any) => ({
        id: crypto.randomUUID(),
        description: row.description || 'Unknown',
        amount: parseFloat(row.amount) || 0,
        category: row.category || 'Other',
        date: row.date || new Date().toISOString().split('T')[0],
      }));
      setExpenses(prev => [...newExpenses, ...prev]);
      toast.success(`${newExpenses.length} expenses imported!`);
    } catch (err) {
      toast.error('Failed to import CSV');
    }
    e.target.value = '';
  };

  return (
    <div className="min-h-screen bg-base-200 p-4 md:p-8">
      <Toaster position="top-right" />
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-4xl font-bold">💰 Smart Expense Tracker</h1>
          <div className="flex gap-2">
            <label className="btn btn-outline btn-sm">
              Import CSV
              <input type="file" accept=".csv" className="hidden" onChange={handleImport} />
            </label>
            <button className="btn btn-outline btn-sm" onClick={() => exportCSV(expenses)}>Export CSV</button>
            <ThemeToggle />
          </div>
        </div>

        <ExpenseForm
          onAddExpense={addExpense}
          initialData={editing || undefined}
          editId={editing?.id}
          onEdit={editExpense}
          onCancel={() => setEditing(null)}
        />

        <ExpenseSummary expenses={expenses} limits={{ Food: 500, Transport: 200, Entertainment: 300 }} />
        <ExpenseChart expenses={expenses} />
        <ExpenseList expenses={expenses} onDelete={deleteExpense} onEdit={setEditing} />
      </div>
    </div>
  );
};

export default App;