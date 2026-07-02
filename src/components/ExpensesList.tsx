import React, { useState } from 'react';
import { Expense } from '../types/expense';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  expenses: Expense[];
  onDelete: (id: string) => void;
  onEdit: (expense: Expense) => void;
}

export const ExpenseList: React.FC<Props> = ({ expenses, onDelete, onEdit }) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'date' | 'amount'>('date');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');

  const filtered = expenses.filter(e => {
    const matchSearch = e.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = categoryFilter === 'All' || e.category === categoryFilter;
    return matchSearch && matchCategory;
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'date') {
      return sortOrder === 'asc' ? new Date(a.date).getTime() - new Date(b.date).getTime() : new Date(b.date).getTime() - new Date(a.date).getTime();
    } else {
      return sortOrder === 'asc' ? a.amount - b.amount : b.amount - a.amount;
    }
  });

  const categories = ['All', ...new Set(expenses.map(e => e.category))];

  return (
    <div className="card bg-base-100 shadow-xl p-6">
      <div className="flex flex-wrap gap-4 mb-4">
        <input
          type="text"
          placeholder="Search expenses..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input input-bordered flex-1 min-w-[200px]"
        />
        <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="select select-bordered">
          {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
        </select>
        <select value={sortBy} onChange={e => setSortBy(e.target.value as 'date' | 'amount')} className="select select-bordered">
          <option value="date">Date</option>
          <option value="amount">Amount</option>
        </select>
        <button onClick={() => setSortOrder(prev => prev === 'asc' ? 'desc' : 'asc')} className="btn btn-outline">
          {sortOrder === 'asc' ? '↑' : '↓'}
        </button>
      </div>

      {sorted.length === 0 ? (
        <p className="text-center text-base-content/60 py-8">No expenses match your filters.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Description</th>
                <th>Category</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {sorted.map(exp => (
                  <motion.tr
                    key={exp.id}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                  >
                    <td>{exp.description}</td>
                    <td><span className="badge badge-ghost">{exp.category}</span></td>
                    <td>{new Date(exp.date).toLocaleDateString()}</td>
                    <td>R{exp.amount.toFixed(2)}</td>
                    <td>
                      <button className="btn btn-sm btn-ghost" onClick={() => onEdit(exp)}>✎</button>
                      <button className="btn btn-sm btn-error" onClick={() => onDelete(exp.id)}>✕</button>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};