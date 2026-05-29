import React from 'react';
import { Link } from 'react-router-dom';

const BlogCard = ({ blog }) => {
  return (
    <div className="group border border-gray-200 p-6 rounded-xl shadow-lg hover:shadow-xl hover:border-blue-300 transition duration-300 bg-white">
      <Link to={`/blogs/${blog.slug}`} className="block">
        <h3 className="text-xl font-bold mb-2 text-blue-800 group-hover:text-blue-700">{blog.title}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{blog.description}</p>
        <div className="text-sm text-gray-500">By {blog.author?.name || 'Unknown'}</div>
      </Link>
    </div>
  );
};

export default BlogCard;
