import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const AttendancePage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');
  const [records, setRecords] = useState([]);
  const [error, setError] = useState('');

  const fetchAttendance = async () => {
    try {
      const url = user.role === 'HR' || user.role === 'ADMIN'
        ? '/attendance'
        : `/attendance/employee/${user.id}`;
      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRecords(res.data);
      setError('');
    } catch (err) {
      console.error('❌ Failed to fetch attendance:', err);
      setError('Failed to fetch attendance records. Please log in again.');
    }
  };

  const markAttendance = async () => {
    try {
      await axios.post('/attendance', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchAttendance();
    } catch (err) {
      console.error('❌ Mark attendance failed:', err);
      alert('Already marked today or failed to mark attendance.');
    }
  };

  useEffect(() => {
    if (user && token) fetchAttendance();
  }, []);

  return (
    <div className="container">
      <h2>Attendance</h2>
      {user.role === 'EMPLOYEE' && (
        <button onClick={markAttendance}>📍 Mark Attendance</button>
      )}
      <h3>Attendance Records</h3>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <table>
        <thead>
          <tr>
            <th>Date</th>
            <th>Time</th>
            {user.role !== 'EMPLOYEE' && <th>Employee ID</th>}
            {user.role !== 'EMPLOYEE' && <th>Employee Name</th>}
          </tr>
        </thead>
        <tbody>
          {records.map((r, i) => (
            <tr key={i}>
              <td>{r.date}</td>
              <td>{r.time}</td>
              {user.role !== 'EMPLOYEE' && <td>{r.employeeId}</td>}
              {user.role !== 'EMPLOYEE' && <td>{r.employeeName}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendancePage;
