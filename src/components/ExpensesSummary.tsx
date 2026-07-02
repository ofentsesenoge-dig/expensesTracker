import React from 'react';
import { Expense, categories } from '../types/expense';

interface Props {
  expenses: Expense[];
  limits?: Record<string, number>;
}

export const ExpenseSummary: React.FC<Props> = ({ expenses, limits = {} }) => {
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);
  const avg = total / (expenses.length || 1);
  const max = expenses.reduce((max, e) => e.amount > max ? e.amount : max, 0);
  const min = expenses.reduce((min, e) => e.amount < min ? e.amount : min, expenses[0]?.amount || 0);

  const categoryTotals = expenses.reduce((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <div className="stat bg-base-100 shadow rounded-box p-4">
        <div className="stat-title">Total</div>
        <div className="stat-value text-primary">R{total.toFixed(2)}</div>
      </div>
      <div className="stat bg-base-100 shadow rounded-box p-4">
        <div className="stat-title">Average</div>
        <div className="stat-value text-secondary">R{avg.toFixed(2)}</div>
      </div>
      <div className="stat bg-base-100 shadow rounded-box p-4">
        <div className="stat-title">Highest</div>
        <div className="stat-value text-accent">R{max.toFixed(2)}</div>
      </div>
      <div className="stat bg-base-100 shadow rounded-box p-4">
        <div className="stat-title">Lowest</div>
        <div className="stat-value">R{min.toFixed(2)}</div>
      </div>

      <div className="col-span-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
          {categories.map(cat => {
            const spent = categoryTotals[cat] || 0;
            const limit = limits[cat] || 0;
            const percent = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
            return (
              <div key={cat} className="bg-base-100 shadow rounded-box p-3">
                <div className="flex justify-between">
                  <span>{cat}</span>
                  <span>R{spent.toFixed(2)} / {limit ? `R${limit}` : '∞'}</span>
                </div>
                {limit > 0 && (
                  <progress className="progress progress-primary w-full" value={percent} max="100"></progress>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};