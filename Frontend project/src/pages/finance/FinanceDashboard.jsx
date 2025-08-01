// src/sections/FinanceDashboard.jsx
import React from 'react';
import { useNavigate } from 'react-router-dom';

const FinanceDashboard = () => {
  const navigate = useNavigate();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Finance Team Dashboard</h1>
      <div className="grid grid-cols-2 gap-6">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded"
          onClick={() => navigate('/payroll')}
        >
          View Payroll Records
        </button>
        <button
          className="bg-green-600 hover:bg-green-800 text-white font-semibold py-2 px-4 rounded"
          onClick={() => navigate('/reports')}
        >
          Financial Reports
        </button>
      </div>
    </div>
  );
};

export default FinanceDashboard;
