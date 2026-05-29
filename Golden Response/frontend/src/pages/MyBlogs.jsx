import React, { useState } from 'react';
import { useMyBlogs } from '../hooks/useMyBlogs';
import BlogCard from '../components/BlogCard';

const MyBlogs = () => {
  const [page, setPage] = useState(1);
  const { data, isLoading } = useMyBlogs(page, 6);
  if (isLoading) return <div className="p-6">Loading...</div>;
  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-4">My Blogs</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.data.map((b) => <BlogCard key={b._id} blog={b} />)}
      </div>
      <div className="flex gap-2 mt-6">
        <button disabled={page<=1} onClick={() => setPage((p)=>p-1)} className="px-3 py-1 border rounded">Prev</button>
        <div className="px-3 py-1">Page {page}</div>
        <button disabled={(page*6)>=data.total} onClick={() => setPage((p)=>p+1)} className="px-3 py-1 border rounded">Next</button>
      </div>
    </div>
  );
};

export default MyBlogs;
