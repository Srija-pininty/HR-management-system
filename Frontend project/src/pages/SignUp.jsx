// import React, { useState } from 'react';
// import axios from '../api/axios';
// import { useNavigate } from 'react-router-dom';
// import './Styles/form.css'

// const Register = () => {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     role: 'EMPLOYEE',
//     department: '',
//   });

//   const handleRegister = async (e) => {
//     e.preventDefault();
//     try {
//       await axios.post('/employees', form, {
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem('token') || ''}`,
//         },
//       });
//       alert('Registration successful');
//       navigate('/');
//     } catch (err) {
//       alert('Registration failed');
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Register New User</h2>
//       <form onSubmit={handleRegister}>
//         <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
//         <input placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
//         // Inside the Register component
//         <input placeholder="Mobile Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
//         <button type="button" onClick={handleSendOtp}>Send OTP</button>
//         <input placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} required />
//         <input placeholder="Password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
//         <input placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
        
//         <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
//           <option value="EMPLOYEE">EMPLOYEE</option>
//           <option value="HR">HR</option>
//           <option value="ADMIN">ADMIN</option>
//           <option value="FINANCE">FINANCE</option>
//         </select>
//         <button type="submit">Register</button>
//       </form>
//     </div>
//   );
// };

// export default Register;

import React, { useState } from 'react';
import axios from '../api/axios';
import { useNavigate, Link } from 'react-router-dom'; // ✅ Imported Link
import './Styles/form.css';

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    department: '',
    role: 'EMPLOYEE',
  });

  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const handleSendOtp = async () => {
    try {
      await axios.post('/auth/send-otp', { phone: form.phone });
      setOtpSent(true);
      alert('OTP sent to your mobile number');
    } catch (err) {
      alert('Failed to send OTP');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/auth/verify-otp', { phone: form.phone, otp });
      await axios.post('/auth/register', form);
      alert('Registration successful');
      navigate('/signin');
    } catch (err) {
      alert('Registration failed or invalid OTP');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Register</h2>
        <form onSubmit={handleRegister}>
          <input placeholder="Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <input placeholder="Phone Number" required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          <input placeholder="Password" required type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <input placeholder="Department" value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} />
          <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="EMPLOYEE">EMPLOYEE</option>
            <option value="HR">HR</option>
            <option value="ADMIN">ADMIN</option>
            <option value="FINANCE">FINANCE</option>
          </select>

          {otpSent ? (
            <input placeholder="Enter OTP" required value={otp} onChange={(e) => setOtp(e.target.value)} />
          ) : (
            <button type="button" onClick={handleSendOtp}>Send OTP</button>
          )}

          <button type="submit">Register</button>
        </form>

        <div className="auth-links">
          <p>Already have an account? <Link to="/signin">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
