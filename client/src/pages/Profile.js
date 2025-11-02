
import React from 'react';
import { useAuth } from '../contexts/AuthContext';

export default function Profile() {
  const { user } = useAuth();
  if (!user) {
    return (
      <div>
        <h2>My Profile</h2>
        <p>Please <a href="/login">login</a> to view your profile.</p>
      </div>
    );
  }
  return (
    <div>
      <h2>My Profile</h2>
      <p><strong>Email:</strong> {user.email}</p>
      {/* Add user-specific reviews here in the future */}
    </div>
  );
}
