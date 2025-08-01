// import React, { useState } from 'react';
// import axios from '../api/axios';
// import { useNavigate } from 'react-router-dom';
// import './Styles/form.css'

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const navigate = useNavigate();

//   const handleLogin = async () => {
//     try {
//       const res = await axios.post('/auth/login', { email, password });
//       localStorage.setItem('token', res.data.token);
//       localStorage.setItem('user', JSON.stringify(res.data.user));
//       navigate('/dashboard');
//     } catch (err) {
//       alert('Login failed');
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Login</h2>
//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
//       <button onClick={handleLogin}>Login</button>
//     </div>
//   );
// };

// export default Login;






import React, { useState } from 'react';
import axios from '../api/axios';
import { useNavigate, Link } from 'react-router-dom';
import './Styles/form.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [forgot, setForgot] = useState(false);
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post('/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      navigate('/dashboard');
    } catch (err) {
      alert('Login failed');
    }
  };

  const handleSendOtp = async () => {
  try {
    await axios.post('/auth/send-otp', { email });
    alert('OTP sent to your registered mobile number');
  } catch (err) {
    alert('Failed to send OTP');
  }
};


  const handlePasswordReset = () => {
    if (otp !== generatedOtp) return alert('❌ Invalid OTP');
    if (newPassword !== confirmPassword) return alert('❌ Passwords do not match');
    // Ideally, call backend API here to reset password
    alert('✅ Password reset successful');
    setForgot(false);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>{forgot ? 'Reset Password' : 'Login'}</h2>

        {!forgot ? (
          <>
            <input placeholder="Email" type="email" onChange={(e) => setEmail(e.target.value)} />
            <input placeholder="Password" type="password" onChange={(e) => setPassword(e.target.value)} />
            <button onClick={handleLogin}>Login</button>
            <div className="auth-links">
              <a href="#" onClick={(e) => { e.preventDefault(); handleSendOtp(); setForgot(true); }}>
                Forgot password?
              </a>
              <p>Don't have an account? <Link to="/signup">Register</Link></p>
            </div>
          </>
        ) : (
          <>
            <input placeholder="Enter OTP" value={otp} onChange={(e) => setOtp(e.target.value)} />
            <input placeholder="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
            <input placeholder="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
            <button onClick={handlePasswordReset}>Reset Password</button>
            <div className="auth-links">
              <a href="#" onClick={(e) => { e.preventDefault(); setForgot(false); }}>Back to Login</a>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Login;
