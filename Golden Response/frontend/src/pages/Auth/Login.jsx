import React, { useState } from 'react';
import { useAuth } from '../../hooks/useAuth';

const Login = () => {
  const { login } = useAuth();
  const [emailOrUsername, setE] = useState('');
  const [password, setP] = useState('');
  const submit = async (e) => {
    e.preventDefault();
    try { await login({ emailOrUsername, password }); alert('Logged in'); } catch (err) { alert('Login failed'); }
  };
  return (
    <div className="max-w-md mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Login</h2>
      <form onSubmit={submit} className="space-y-3">
        <input value={emailOrUsername} onChange={(e) => setE(e.target.value)} placeholder="Email or username" className="w-full p-2 border rounded" />
        <input value={password} onChange={(e) => setP(e.target.value)} type="password" placeholder="Password" className="w-full p-2 border rounded" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
      </form>
    </div>
  );
};

export default Login;
