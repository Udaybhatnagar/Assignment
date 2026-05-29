import React from 'react';
import { useAuth } from '../hooks/useAuth';

const Profile = () => {
  const { user } = useAuth();
  if (!user) return <div className="p-6">Not found</div>;
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-4">{user.name}</h2>
      <p className="text-gray-600 mb-2">@{user.username}</p>
      <p className="text-gray-700">{user.bio || 'No bio yet.'}</p>
    </div>
  );
};

export default Profile;
