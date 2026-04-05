import { useState } from 'react';
import { API } from '../services/api';
import Modal from './Modal';

export default function RecordTable({ records, refresh }: any) {
  const [selected, setSelected] = useState<any>(null);

  const handleDelete = async (id: number) => {
    await API.delete(`/records/${id}`);
    refresh();
  };

  const handleUpdate = async () => {
    await API.put(`/records/${selected.id}`, {
      ...selected,
      amount: Number(selected.amount),
      date: new Date(selected.date).toISOString()
    });
    setSelected(null);
    refresh();
  };

  return (
    <>
      <table className="w-full bg-white dark:bg-gray-800 rounded-xl shadow">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700">
            <th>Amount</th>
            <th>Type</th>
            <th>Category</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {records.map((r: any) => (
            <tr key={r.id} className="text-center border-t">
              <td>₹{r.amount}</td>
              <td>{r.type}</td>
              <td>{r.category}</td>
              <td>{new Date(r.date).toLocaleDateString()}</td>

              <td className="space-x-2">
                <button className="bg-blue-500 px-2 text-white"
                  onClick={() => setSelected(r)}>
                  Edit
                </button>

                <button className="bg-red-500 px-2 text-white"
                  onClick={() => handleDelete(r.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {selected && (
        <Modal onClose={() => setSelected(null)}>
          <input
            className="border p-2 w-full mb-2"
            value={selected.amount}
            onChange={(e) =>
              setSelected({ ...selected, amount: e.target.value })
            }
          />

          <button className="bg-green-500 text-white p-2 w-full"
            onClick={handleUpdate}>
            Save
          </button>
        </Modal>
      )}
    </>
  );
}