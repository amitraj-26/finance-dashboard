import { useEffect, useState } from 'react';
import { API } from '../services/api';
import MainLayout from '../layouts/MainLayout';
import TransactionModal from '../components/TransactionModal';

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts';

export default function Dashboard() {
  const [data, setData] = useState<any>({
    income: 0,
    expense: 0,
    records: []
  });

  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState<any>(null);

  const fetchData = async () => {
  try {
    const res = await API.get('/records');

    const records = res.data.data || res.data || [];

    console.log("UPDATED RECORDS:", records); // 🔥 DEBUG

    let income = 0;
    let expense = 0;

    records.forEach((r: any) => {
      if (r.type === 'income') income += Number(r.amount);
      else expense += Number(r.amount);
    });

    setData({
      income,
      expense,
      records:[...records]
    });

  } catch (err) {
    console.log(err);
  }
};

  useEffect(() => {
    fetchData();
  }, []);

  // ✅ LINE CHART DATA
  const chartData = data.records.map((r: any) => ({
    date: new Date(r.date).toLocaleDateString(),
    income: r.type === 'income' ? r.amount : 0,
    expense: r.type === 'expense' ? r.amount : 0
  }));

  // ✅ PIE CHART DATA
  const categoryData = Object.values(
    data.records.reduce((acc: any, r: any) => {
      if (r.type === 'expense') {
        acc[r.category] = acc[r.category] || { name: r.category, value: 0 };
        acc[r.category].value += r.amount;
      }
      return acc;
    }, {})
  );

  const COLORS = ['#6366f1', '#22c55e', '#f59e0b', '#ef4444'];

  return (
    <MainLayout>

      {/* CARDS */}
      <div className="grid grid-cols-4 gap-6 mb-6">
        <div className="bg-white p-5 rounded-xl shadow">
          <p>Total Income</p>
          <h2>₹{data.income}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Total Expense</p>
          <h2>₹{data.expense}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Balance</p>
          <h2>₹{data.income - data.expense}</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow">
          <p>Transactions</p>
          <h2>{data.records.length}</h2>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">

        {/* LEFT */}
        <div className="col-span-2 space-y-6">

          {/* LINE CHART */}
          <div className="bg-white p-5 rounded-xl shadow">
            <h3 className="mb-3">Analytics</h3>

            {chartData.length === 0 ? (
              <p className="text-gray-400">No data</p>
            ) : (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={chartData}>
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line dataKey="income" stroke="#22c55e" />
                  <Line dataKey="expense" stroke="#ef4444" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* TABLE */}
          <div className="bg-white p-5 rounded-xl shadow">

            <div className="flex justify-between mb-3">
              <h3>Transactions</h3>

              <button
                onClick={() => setShowModal(true)}
                className="bg-indigo-500 text-white px-3 py-1 rounded"
              >
                + Add
              </button>
            </div>

            {data.records.map((r: any) => (
              <div key={r.id} className="flex justify-between border-b py-2">

                <span>{r.category}</span>
                <span>₹{Number(r.amount)}</span>

                <div className="space-x-2">
                  <button
                    onClick={() => {
                      setEditData(r);
                      setShowModal(true);
                    }}
                    className="text-blue-500"
                  >
                    Edit
                  </button>

                  <button
                    onClick={async () => {
                      await API.delete(`/records/${r.id}`);
                      fetchData();
                    }}
                    className="text-red-500"
                  >
                    Delete
                  </button>
                </div>

              </div>
            ))}

          </div>

        </div>

        {/* RIGHT */}
        <div className="bg-white p-5 rounded-xl shadow">

          <h3 className="mb-3">Category</h3>

          {categoryData.length === 0 ? (
            <p className="text-gray-400">No expense data</p>
          ) : (
            <PieChart width={200} height={200}>
              <Pie data={categoryData} dataKey="value" outerRadius={80}>
                {categoryData.map((_: any, i: number) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
            
          )}
          <div className="mt-6 bg-white p-4 rounded-xl shadow">

  <h3 className="mb-3 font-semibold">Overview</h3>

  <div className="space-y-2 text-sm">

    <div className="flex justify-between">
      <span>Total Income</span>
      <span className="text-green-500">₹{data.income}</span>
    </div>

    <div className="flex justify-between">
      <span>Total Expense</span>
      <span className="text-red-500">₹{data.expense}</span>
    </div>

    <div className="flex justify-between">
      <span>Balance</span>
      <span className="font-semibold">
        ₹{data.income - data.expense}
      </span>
    </div>

  </div>

</div>

        </div>

      </div>

      {/* MODAL */}
      {showModal && (
        <TransactionModal
          onClose={() => {
            setShowModal(false);
            setEditData(null);
          }}
          refresh={fetchData}
          editData={editData}
        />
      )}

    </MainLayout>
  );
}