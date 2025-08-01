import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = ({ user }) => {
  if (!user) return null;
  const role = user.role;

  return (
    <div className="sidebar">
      <h3>HRMS</h3>
      <ul>
        <li><Link to="/">Dashboard</Link></li>
        <li><Link to="/attendance">Mark Attendance</Link></li>
        <li><Link to="/attendance/history">Attendance History</Link></li>
        <li><Link to="/leave">Apply Leave</Link></li>
        <li><Link to="/leave/history">My Leave</Link></li>
        <li><Link to="/payroll">Payroll</Link></li>
        <li><Link to="/recruitment">Recruitment</Link></li>
        <li><Link to="/performance">Performance</Link></li>
        <Link to="/profile">👤 My Profile</Link>
        <Link to="/leave">📝 My Leaves</Link>
        <Link to="/attendance">🕒 My Attendance</Link>
        <Link to="/payroll">💰 My Payroll</Link>
        <li><Link to="/training">Training</Link></li>
        {user.role === 'FINANCE' && (
          <li><Link to="/finance-dashboard">Finance Dashboard</Link></li>
        )}

        {role === 'ADMIN' && (
          <li><Link to="/reports">Reports</Link></li>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
