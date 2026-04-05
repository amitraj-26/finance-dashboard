import { useState } from 'react';
import { API } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast/headless';
// import toast from 'react-hot-toast';
toast.success('Login successful!'); // 🔥 ADD THIS
export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
  try {
    const res = await API.post('/auth/login', {
      email,
      password,
    });

    login(res.data); // 🔥 IMPORTANT

    navigate('/dashboard');

  } catch (err: any) {
    console.log(err);
    alert('Login failed');
  }
};

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600">

      <div className="bg-white p-8 rounded-2xl shadow-lg w-96">

        <h2 className="text-2xl font-bold mb-6 text-center">
          Login
        </h2>

        <input
          className="border p-2 w-full mb-3 rounded"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3 rounded"
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="bg-indigo-500 text-white w-full p-2 rounded hover:bg-indigo-600"
          onClick={handleLogin}
        >
          Login
        </button>
      </div>
    </div>
  );
}