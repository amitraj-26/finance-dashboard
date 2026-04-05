import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function MainLayout({ children }: any) {
  const { user, isAdmin, isAnalyst, logout } = useAuth();
  const { dark, setDark } = useTheme();

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-gradient-to-b from-gray-900 to-black text-white p-6 flex flex-col justify-between">

        {/* TOP */}
        <div>
          <h2 className="text-1xl font-bold mb-8">💰Financial Dashboard</h2>

          <ul className="space-y-4">

            {/* ALL USERS */}
            <li>
              <Link to="/dashboard" className="hover:text-gray-300">
                🏠 Dashboard
              </Link>
            </li>

            {/* ANALYST + ADMIN */}
            {(isAnalyst || isAdmin) && (
              <li>
                <Link to="/records" className="hover:text-gray-300">
                  💸 Expenses
                </Link>
              </li>
            )}

            {/* ADMIN ONLY */}
            {isAdmin && (
              <li>
                <Link to="/admin" className="hover:text-gray-300">
                  👑 Admin Panel
                </Link>
              </li>
            )}

          </ul>
        </div>

        {/* BOTTOM */}
        <div className="space-y-3">

          <button
            onClick={() => setDark(!dark)}
            className="w-full bg-gray-700 p-2 rounded hover:bg-gray-600"
          >
            {dark ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>

          <button
            onClick={logout}
            className="w-full bg-red-500 p-2 rounded hover:bg-red-600"
          >
            Logout
          </button>

        </div>
      </div>

      {/* MAIN CONTENT */}
      <div className="flex-1 p-6 bg-gray-100">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">

          <h1 className="text-2xl font-bold">
            Welcome, {user?.name || 'User'} 👋
          </h1>

          <input
            placeholder="Search..."
            className="px-3 py-2 border rounded-md bg-white dark:bg-gray-800"
          />

        </div>

        {/* PAGE CONTENT */}
        {children}

      </div>
    </div>
  );
}