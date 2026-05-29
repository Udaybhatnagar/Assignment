import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import api from '../services/api';
import { profileSchema } from '../validators/profileValidator';

const ProfileEdit = () => {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: '', bio: '', website: '', socialLinks: '' });
  const [avatarFile, setAvatarFile] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => { if (user) setForm({ name: user.name || '', bio: user.bio || '', website: user.website || '', socialLinks: user.socialLinks ? JSON.stringify(user.socialLinks) : '' }); }, [user]);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      profileSchema.parse(form);
    } catch (err) { setError(err.errors ? err.errors[0].message : err.message); return; }
    const fd = new FormData();
    fd.append('name', form.name);
    fd.append('bio', form.bio);
    fd.append('website', form.website);
    fd.append('socialLinks', form.socialLinks);
    if (avatarFile) fd.append('avatar', avatarFile);
    try {
      const res = await api.patch('/users/me', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      setUser(res.data.user);
      alert('Profile updated');
    } catch (err) {
      setError(err.response?.data?.error || 'Update failed');
    }
  };

  if (!user) return <div className="p-6">Not logged in</div>;

  return (
    <div className="max-w-xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Profile</h2>
      {error && <div className="text-red-600 mb-3">{error}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className="w-full p-2 border rounded" />
        <textarea value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} placeholder="Bio" className="w-full p-2 border rounded" />
        <input value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="Website (https://...)" className="w-full p-2 border rounded" />
        <textarea value={form.socialLinks} onChange={(e) => setForm({ ...form, socialLinks: e.target.value })} placeholder='Social links JSON, e.g. {"twitter":"..."}' className="w-full p-2 border rounded" />
        <div>
          <label className="block mb-1">Avatar</label>
          <input type="file" accept="image/*" onChange={(e) => setAvatarFile(e.target.files?.[0] || null)} />
        </div>
        <div className="flex gap-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
        </div>
      </form>
    </div>
  );
};

export default ProfileEdit;
