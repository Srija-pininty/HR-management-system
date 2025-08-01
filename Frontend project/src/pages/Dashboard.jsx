import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Styles/Dashboard.css';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2>👋 Welcome, {user?.name}</h2>
        <p><strong>Role:</strong> {user?.role}</p>
        <div className="button-grid">
          <button className="btn btn-blue" onClick={() => navigate('/leave')}>Leave</button>
          <button className="btn btn-purple" onClick={() => navigate('/attendance')}>Attendance</button>
          <button className="btn btn-green" onClick={() => navigate('/payroll')}>Payroll</button>
          <button className="btn btn-orange" onClick={() => navigate('/performance')}>Performance</button>
          <button className="btn btn-yellow" onClick={() => navigate('/training')}>Training</button>
          <button className="btn btn-gray" onClick={() => navigate('/selfservicepage')}>My Profile</button>

          {(user.role === 'HR' || user.role === 'ADMIN') && (
            <>
              <button className="btn btn-green" onClick={() => navigate('/employees')}>Employee</button>
              <button className="btn btn-yellow" onClick={() => navigate('/training')}>Training</button>
              <button className="btn btn-pink" onClick={() => navigate('/jobs')}>Recruitment</button>
            </>
          )}

          {(user.role === 'ADMIN' || user.role === 'FINANCE') && (
            <button className="btn btn-dark" onClick={() => navigate('/reports')}>Reports</button>
          )}
        </div>

        <button className="btn btn-red logout-btn" onClick={logout}>🚪 Logout</button>
      </div>
    </div>
  );
};

export default Dashboard;
