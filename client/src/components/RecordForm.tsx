import { useState } from 'react';
import { API } from '../services/api';
import toast from 'react-hot-toast';

export default function RecordForm({ onAdd }: any) {
  const [form, setForm] = useState({
    amount: '',
    type: 'income',
    category: '',
    date: ''
  });

  const handleSubmit = async () => {
    try {
      const res = await API.post('/records', {
        ...form,
        amount: Number(form.amount),
        date: new Date(form.date).toISOString()
      });

      toast.success("Record added");
      onAdd(res.data);

    } catch {
      toast.error("Failed");
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow mb-4">
      <h3 className="font-bold mb-2">Add Record</h3>

      <input className="border p-2 w-full mb-2"
        placeholder="Amount"
        onChange={(e) => setForm({ ...form, amount: e.target.value })} />

      <select className="border p-2 w-full mb-2"
        onChange={(e) => setForm({ ...form, type: e.target.value })}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input className="border p-2 w-full mb-2"
        placeholder="Category"
        onChange={(e) => setForm({ ...form, category: e.target.value })} />

      <input type="date" className="border p-2 w-full mb-2"
        onChange={(e) => setForm({ ...form, date: e.target.value })} />

      <button
        className="bg-green-500 text-white p-2 w-full rounded"
        onClick={handleSubmit}
      >
        Add
      </button>
    </div>
  );
}