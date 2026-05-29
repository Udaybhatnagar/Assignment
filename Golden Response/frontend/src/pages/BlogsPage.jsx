import React from 'react';
import { useBlogs } from '../hooks/useBlogs';
import BlogCard from '../components/BlogCard';

const BlogsPage = () => {
  const { data, isLoading } = useBlogs({ page: 1, limit: 12 });
  if (isLoading) return <div className="p-6">Loading...</div>;
  return (
    <div className="p-6 font-raleway">
      <h2 className="text-4xl font-semibold mb-6 text-center text-blue-900">All Blog Posts</h2>
      <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {data.data.map((b) => (
          <BlogCard key={b._id} blog={b} />
        ))}
      </div>
    </div>
  );
};

export default BlogsPage;
