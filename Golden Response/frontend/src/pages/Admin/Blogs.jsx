import React, { useState } from 'react';
import api from '../../services/api';
import { useQuery } from '@tanstack/react-query';

const AdminBlogs = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useQuery(['adminBlogs', page], async () => { const r = await api.get('/admin/blogs', { params: { page, limit: 10 } }); return r.data; });
  if (isLoading) return <div className="p-6">Loading...</div>;
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">All Blogs</h2>
      <ul>
        {data.data.map(b => (
          <li key={b._id} className="py-2 border-b">{b.title} — by {b.author?.name}</li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <button disabled={page<=1} onClick={() => setPage(p=>p-1)} className="px-3 py-1 border rounded">Prev</button>
        <button onClick={() => setPage(p=>p+1)} className="px-3 py-1 border rounded">Next</button>
      </div>
    </div>
  );
};

export default AdminBlogs;
