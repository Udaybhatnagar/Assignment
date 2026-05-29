import React from 'react';
import api from '../../services/api';
import { useQuery } from '@tanstack/react-query';

const Users = () => {
  const { data, isLoading } = useQuery(['adminUsers'], async () => { const r = await api.get('/admin/users'); return r.data; });
  if (isLoading) return <div className="p-6">Loading...</div>;
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Users</h2>
      <ul>
        {data.data.map(u => (
          <li key={u._id} className="py-2 border-b">{u.name} — @{u.username} — {u.email}</li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
