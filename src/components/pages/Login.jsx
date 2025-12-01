import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const { login } = useAuth();
  const [name, setName] = useState('');
  const nav = useNavigate();

  const handle = (e) => {
    e.preventDefault();
    login(name || 'Admin');
    nav('/');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-lightGray">
      <form onSubmit={handle} className="bg-white p-6 rounded-xl shadow w-full max-w-md">
        <h2 className="text-xl font-semibold mb-4">Iniciar sesión</h2>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Usuario" className="w-full p-2 border rounded mb-3" />
        <button className="w-full bg-primary text-white p-2 rounded">Ingresar</button>
      </form>
    </div>
  );
}
