import { useEffect, useState } from 'react';
import { API } from '../services/api';
import MainLayout from '../layouts/MainLayout';

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [openUser, setOpenUser] = useState<number | null>(null);

  const fetchUsers = async () => {
    const res = await API.get('/admin/users');
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <MainLayout>

      <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>

      {users.map((user: any) => (
        <div key={user.id} className="bg-white p-4 mb-4 rounded-xl shadow">

          <div
            className="flex justify-between cursor-pointer"
            onClick={() =>
              setOpenUser(openUser === user.id ? null : user.id)
            }
          >
            <span>{user.name} ({user.role})</span>
            <span>▼</span>
          </div>

          {openUser === user.id && (
            <div className="mt-3 space-y-1">

              {user.records.length === 0 ? (
                <p className="text-gray-400">No transactions</p>
              ) : (
                user.records.map((r: any) => (
                  <div key={r.id} className="flex justify-between border-b py-1">
                    <span>{r.category}</span>
                    <span>₹{r.amount}</span>
                  </div>
                ))
              )}

            </div>
          )}

        </div>
      ))}

    </MainLayout>
  );
}