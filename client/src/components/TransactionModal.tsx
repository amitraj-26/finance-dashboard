import { useState, useEffect } from 'react';
import { API } from '../services/api';

export default function TransactionModal({ onClose, refresh, editData }: any) {

  const [form, setForm] = useState({
    amount: '',
    type: 'expense',
    category: '',
    date: ''
  });

  useEffect(() => {
    if (editData) {
      setForm({
        amount: editData.amount,
        type: editData.type,
        category: editData.category,
        date: editData.date.split('T')[0]
      });
    }
  }, [editData]);

  const handleSubmit = async () => {
  console.log("CLICKED");

  try {
    const payload = {
      amount: Number(form.amount),
      type: form.type,
      category: form.category,
      date: new Date(form.date).toISOString()
    };

    console.log("PAYLOAD:", payload);

    const res = await API.post('/records', payload);

    console.log("RESPONSE:", res.data);

    await refresh();
    onClose();

  } catch (err) {
    console.log("ERROR:", err);
    alert("Failed to add");
  }
};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center">

      <div className="bg-white p-6 rounded-xl w-96">

        <h2 className="text-lg font-semibold mb-4">
          {editData ? 'Edit' : 'Add'} Transaction
        </h2>

        <input
          placeholder="Amount"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />

        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="w-full mb-3 p-2 border rounded"
        />

        <input
          type="date"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
          className="w-full mb-4 p-2 border rounded"
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-indigo-500 text-white py-2 rounded"
        >
          {editData ? 'Update' : 'Add'}
        </button>

      </div>
    </div>
  );
}