import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Records from './pages/Records';

function App() {
  const { user, isAdmin, isAnalyst } = useAuth();

  return (
    <BrowserRouter>
      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={!user ? <Login /> : <Navigate to="/dashboard" />}
        />

        {/* DASHBOARD (ALL LOGGED USERS) */}
        <Route
          path="/dashboard"
          element={user ? <Dashboard /> : <Navigate to="/" />}
        />

        {/* EXPENSES (ANALYST + ADMIN) */}
        <Route
          path="/records"
          element={
            user && (isAdmin || isAnalyst)
              ? <Records />
              : <Navigate to="/" />
          }
        />

        {/* ADMIN ONLY */}
        <Route
          path="/admin"
          element={
            user && isAdmin
              ? <Admin />
              : <Navigate to="/" />
          }
        />

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;