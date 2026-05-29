import React from 'react';
import { useParams } from 'react-router-dom';
import { useBlog } from '../hooks/useBlogs';
import ReactMarkdown from 'react-markdown';

const BlogDetailsPage = () => {
  const { slug } = useParams();
  const { data: blog, isLoading } = useBlog(slug);
  if (isLoading) return <div className="p-6">Loading...</div>;
  if (!blog) return <div className="p-6">Not found</div>;
  return (
    <article className="p-6 font-raleway max-w-4xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-extrabold text-blue-800 mb-6 leading-snug">{blog.title}</h1>
      <div className="prose prose-blue max-w-none text-gray-800 leading-relaxed text-lg">
        <ReactMarkdown>{blog.content || ''}</ReactMarkdown>
      </div>
    </article>
  );
};

export default BlogDetailsPage;
