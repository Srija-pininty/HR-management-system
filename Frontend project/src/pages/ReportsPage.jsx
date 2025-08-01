import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const ReportsPage = () => {
  const token = localStorage.getItem('token');
  const [data, setData] = useState({});

  const fetchReport = async () => {
    try {
      const res = await axios.get('/reports/summary', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setData(res.data);
    } catch (err) {
      alert("Failed to fetch report");
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  return (
    <div className="container">
      <h2>📊 HRMS Summary Report</h2>
      <ul>
        <li><strong>Total Employees:</strong> {data.totalEmployees}</li>
        <li><strong>Today's Leaves:</strong> {data.totalLeavesToday}</li>
        <li><strong>Today's Attendance:</strong> {data.totalAttendanceToday}</li>
        <li><strong>Total Payroll Records:</strong> {data.totalPayrollRecords}</li>
        <li><strong>Paid Payrolls:</strong> {data.paidPayrolls}</li>
        <li><strong>Pending Payrolls:</strong> {data.pendingPayrolls}</li>
      </ul>
    </div>
  );
};

export default ReportsPage;
