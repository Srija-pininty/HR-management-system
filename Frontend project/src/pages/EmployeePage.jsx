import React, { useEffect, useState } from 'react';
import axios from '../api/axios';
import './Styles/component.css'

const EmployeePage = () => {
  const [employees, setEmployees] = useState([]);
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user'));

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const res = await axios.get('/employees', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEmployees(res.data);
      } catch (err) {
        console.error('❌ Failed to fetch employees:', err);
      }
    };

    fetchEmployees();
  }, []);
  const handleTerminate = async (id) => {
    if (!window.confirm('Are you sure you want to terminate this employee?')) return;

    try {
      await axios.delete(`/employees/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setEmployees(prev => prev.filter(emp => emp.id !== id));
      alert('✅ Employee terminated successfully');
    } catch (err) {
      console.error('❌ Failed to terminate employee:', err);
      alert('Failed to terminate employee');
    }
  };



  if (user.role !== 'ADMIN' && user.role !== 'HR') {
    return <p>🚫 You do not have permission to view this page.</p>;
  }

  return (
    <div className="container">
      <h2>All Employees</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(employees) && employees.map(emp => (
            <tr key={emp.id}>
              <td>{emp.name}</td>
              <td>{emp.email}</td>
              <td>{emp.role}</td>
              <td>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {/* <button onClick={() => alert("View details coming soon!")}>👁 View</button>
                  <button onClick={() => alert("Edit feature coming soon!")}>✏ Edit</button> */}
                  <button onClick={() => handleTerminate(emp.id)} style={{ backgroundColor: '#e74c3c', color: '#fff' }}>
                    🗑 Terminate
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EmployeePage;
