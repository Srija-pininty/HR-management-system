import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { useNavigate } from 'react-router-dom';

const SelfServicePage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    password: ''
  });

  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`/employees/${user.id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });

        setForm({
          name: res.data.name || '',
          email: res.data.email || '',
          phone: res.data.phone || '',
          address: res.data.address || '',
          password: ''
        });
      } catch (err) {
        console.error('Failed to load profile:', err);
      }
    };

    if (user?.id) {
      fetchProfile();
    }
  }, [user?.id, token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/self/profile/${user.id}`, form, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccess('✅ Profile updated successfully!');
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000); // wait 2 sec before redirect
    } catch (err) {
      console.error('Update error:', err);
      alert('❌ Failed to update profile.');
    }
  };

  return (
    <div className="container">
      <h2>My Profile</h2>
      <form onSubmit={handleUpdate}>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          required
        />
        <input
          type="text"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone"
        />
        <input
          type="text"
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Address"
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="New Password (optional)"
        />
        <button type="submit">Update</button>
      </form>

      {success && <p style={{ color: 'green', marginTop: '10px' }}>{success}</p>}
    </div>
  );
};

export default SelfServicePage;
