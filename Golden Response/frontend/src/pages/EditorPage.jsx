import React, { useState } from 'react';
import { useCreateBlog } from '../hooks/useBlogs';

const EditorPage = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const create = useCreateBlog();

  const handlePublish = async () => {
    await create.mutateAsync({ title, content, status: 'published' });
    alert('Published');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" className="w-full p-3 mb-4 border rounded" />
      <textarea value={content} onChange={(e) => setContent(e.target.value)} rows={14} className="w-full p-3 border rounded" />
      <div className="mt-4 flex gap-3">
        <button onClick={handlePublish} className="bg-blue-600 text-white px-4 py-2 rounded">Publish</button>
      </div>
    </div>
  );
};

export default EditorPage;
