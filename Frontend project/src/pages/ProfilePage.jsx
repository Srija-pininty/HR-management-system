import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const ProfilePage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [profile, setProfile] = useState({});
  const [newPassword, setNewPassword] = useState('');

  const fetchProfile = async () => {
    try {
      const res = await axios.get(`/employees/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProfile(res.data);
    } catch (err) {
      alert('Failed to load profile');
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    try {
      await axios.put(
        `/auth/change-password/${user.id}`,
        { newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Password changed successfully!');
      setNewPassword('');
    } catch (err) {
      alert('Failed to change password.');
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  return (
    <div className="container">
      <h2>My Profile</h2>
      <p><strong>ID:</strong> {profile.id}</p>
      <p><strong>Name:</strong> {profile.name}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <p><strong>Department:</strong> {profile.department}</p>
      <p><strong>Role:</strong> {profile.role}</p>

      <h3>Change Password</h3>
      <form onSubmit={changePassword}>
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <button type="submit">Update Password</button>
      </form>
    </div>
  );
};

export default ProfilePage;
