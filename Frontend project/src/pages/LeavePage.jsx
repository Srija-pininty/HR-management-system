import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import './Styles/component.css';

const LeavePage = () => {
  const [leaves, setLeaves] = useState([]);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const fetchLeaves = async () => {
    try {
      const url = user.role === 'EMPLOYEE' ? '/leaves/employee' : '/leaves';
      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLeaves(res.data);
      setError('');
    } catch (err) {
      console.error('❌ Failed to fetch leaves:', err);
      setError('Failed to fetch leave data.');
    }
  };

  const applyLeave = async () => {
    if (!startDate || !endDate || !reason) {
      setError('Please fill in all fields.');
      return;
    }

    try {
      await axios.post('/leaves', { startDate, endDate, reason }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setStartDate('');
      setEndDate('');
      setReason('');
      fetchLeaves();
    } catch (err) {
      console.error('❌ Failed to apply leave:', err);
      setError('Leave application failed.');
    }
  };

  const updateLeaveStatus = async (id, status) => {
    try {
      await axios.put(`/leaves/${id}/status?status=${status}`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchLeaves();
    } catch (err) {
      console.error(`❌ Failed to ${status} leave:`, err);
      setError('Failed to update leave status.');
    }
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  return (
    <div className="container">
      <h2>Leave Management</h2>

      {user.role === 'EMPLOYEE' && (
        <div className="form">
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            required
          />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            required
          />
          <input
            type="text"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Reason"
            required
          />
          <button onClick={applyLeave}>Apply Leave</button>
        </div>
      )}

      {error && <p className="error-text">{error}</p>}

      <table className="styled-table">
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Employee</th>
            <th>Reason</th>
            <th>Start</th>
            <th>End</th>
            <th>Status</th>
            {(user.role === 'HR' || user.role === 'ADMIN') && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {leaves.map((leave) => (
            <tr key={leave.id}>
              <td>{leave.employee?.id}</td>
              <td>{leave.employee?.name}</td>
              <td>{leave.reason}</td>
              <td>{leave.startDate}</td>
              <td>{leave.endDate}</td>
              <td>{leave.status}</td>
              {(user.role === 'HR' || user.role === 'ADMIN') && (
                <td>
                  {leave.status === 'PENDING' && (
                    <>
                      <button className="approve-btn" onClick={() => updateLeaveStatus(leave.id, 'APPROVED')}>
                        Approve
                      </button>
                      <button className="reject-btn" onClick={() => updateLeaveStatus(leave.id, 'REJECTED')}>
                        Reject
                      </button>
                    </>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeavePage;
