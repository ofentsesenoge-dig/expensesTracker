import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { ExpenseInput, categories } from '../types/expense';
import toast from 'react-hot-toast';

const schema = z.object({
  description: z.string().min(1, 'Description is required'),
  amount: z.number().positive('Amount must be positive'),
  category: z.string().min(1, 'Category is required'),
  date: z.string().min(1, 'Date is required'),
});

type FormData = z.infer<typeof schema>;

interface Props {
  onAddExpense: (expense: ExpenseInput) => void;
  initialData?: ExpenseInput;
  onEdit?: (id: string, data: ExpenseInput) => void;
  editId?: string;
  onCancel?: () => void;
}

export const ExpenseForm: React.FC<Props> = ({ onAddExpense, initialData, onEdit, editId, onCancel }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: initialData || {
      description: '',
      amount: 0,
      category: categories[0],
      date: new Date().toISOString().split('T')[0],
    },
  });

  const onSubmit: SubmitHandler<FormData> = (data) => {
    if (editId && onEdit) {
      onEdit(editId, data);
      toast.success('Expense updated!');
    } else {
      onAddExpense(data);
      toast.success('Expense added!');
    }
    reset();
    if (onCancel) onCancel();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="card bg-base-100 shadow-xl p-6 mb-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="label">Description</label>
          <input {...register('description')} className="input input-bordered w-full" placeholder="Coffee" />
          {errors.description && <span className="text-error text-sm">{errors.description.message}</span>}
        </div>
        <div>
          <label className="label">Amount (R)</label>
          <input {...register('amount', { valueAsNumber: true })} type="number" step="0.01" className="input input-bordered w-full" placeholder="50.00" />
          {errors.amount && <span className="text-error text-sm">{errors.amount.message}</span>}
        </div>
        <div>
          <label className="label">Category</label>
          <select {...register('category')} className="select select-bordered w-full">
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Date</label>
          <input {...register('date')} type="date" className="input input-bordered w-full" />
          {errors.date && <span className="text-error text-sm">{errors.date.message}</span>}
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <button type="submit" className="btn btn-primary">
          {editId ? 'Update' : 'Add'} Expense
        </button>
        {onCancel && (
          <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
        )}
      </div>
    </form>
  );
};