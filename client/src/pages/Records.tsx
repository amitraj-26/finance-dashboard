import { useEffect, useState } from 'react';
import { API } from '../services/api';
import MainLayout from '../layouts/MainLayout';

export default function Records() {
  const [records, setRecords] = useState([]);

  const fetchRecords = async () => {
    const res = await API.get('/records');
    setRecords(res.data.data || res.data || []);
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  return (
    <MainLayout>

      <h2 className="text-xl font-bold mb-4">My Expenses</h2>

      <div className="bg-white p-4 rounded-xl shadow">

        {records.length === 0 ? (
          <p className="text-gray-400">No transactions</p>
        ) : (
          records.map((r: any) => (
            <div key={r.id} className="flex justify-between border-b py-2">
              <span>{r.category}</span>
              <span>₹{Number(r.amount)}</span>
            </div>
          ))
        )}

      </div>

    </MainLayout>
  );
}