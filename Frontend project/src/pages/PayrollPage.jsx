// import React, { useEffect, useState } from 'react';
// import axios from '../api/axios';

// const PayrollPage = () => {
//   const user = JSON.parse(localStorage.getItem('user'));
//   const token = localStorage.getItem('token');

//   const [payrolls, setPayrolls] = useState([]);
//   const [form, setForm] = useState({
//     employeeId: '',
//     salaryMonth: '',
//     baseSalary: '',
//     deductions: '',
//     paymentStatus: 'PENDING'
//   });

//   const [error, setError] = useState(''); 

//   const fetchPayrolls = async () => {
//     try {
//       const url =
//         user.role === 'ADMIN' || user.role === 'FINANCE'
//           ? '/payroll'
//           : `/payroll/employee/${user.id}`;

//       const res = await axios.get(url, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       setPayrolls(res.data);
//     } catch (err) {
//       console.error('Failed to fetch payroll data:', err);
//     }
//   };

//   const markAsPaid = async (id) => {
//     try {
//       await axios.put(
//         `/payroll/${id}/pay`,
//         {},
//         { headers: { Authorization: `Bearer ${token}` } }
//       );
//       fetchPayrolls();
//     } catch (err) {
//       console.error('Failed to mark payroll as paid:', err);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const netSalary = parseFloat(form.baseSalary) - parseFloat(form.deductions);

//       const payload = {
//         employeeId: parseInt(form.employeeId),
//         salaryMonth: form.salaryMonth,
//         baseSalary: parseFloat(form.baseSalary),
//         deductions: parseFloat(form.deductions),
//         netSalary,
//         paymentStatus: form.paymentStatus
//       };

//       await axios.post('/payroll', payload, {
//         headers: { Authorization: `Bearer ${token}` }
//       });

//       setForm({
//         employeeId: '',
//         salaryMonth: '',
//         baseSalary: '',
//         deductions: '',
//         paymentStatus: 'PENDING'
//       });
//       setError(''); // ✅ Clear error after successful submit
//       fetchPayrolls();
//     } catch (err) {
//       console.error('Failed to add payroll record:', err);

//       if (
//         err.response &&
//         err.response.data &&
//         err.response.data.message?.includes('Employee not found')
//       ) {
//         setError('Employee does not exist. Please enter a valid Employee ID.');
//       } else {
//         setError('Something went wrong. Please try again.');
//       }
//     }
//   };

//   useEffect(() => {
//     fetchPayrolls();
//   }, []);

//   return (
//     <div className="container">
//       <h2>Payroll Management</h2>

//       {(user.role === 'ADMIN' || user.role === 'HR' || user.role === 'FINANCE') && (
//         <form onSubmit={handleSubmit} className="payroll-form">
//           <input
//             type="number"
//             value={form.employeeId}
//             onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
//             placeholder="Enter Employee ID"
//             required
//           />
//           <input
//             type="text"
//             placeholder="Salary Month"
//             value={form.salaryMonth}
//             onChange={(e) => setForm({ ...form, salaryMonth: e.target.value })}
//             required
//           />
//           <input
//             type="number"
//             placeholder="Base Salary"
//             value={form.baseSalary}
//             onChange={(e) => setForm({ ...form, baseSalary: e.target.value })}
//             required
//           />
//           <input
//             type="number"
//             placeholder="Deductions"
//             value={form.deductions}
//             onChange={(e) => setForm({ ...form, deductions: e.target.value })}
//             required
//           />
//           <select
//             value={form.paymentStatus}
//             onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}
//           >
//             <option value="PENDING">PENDING</option>
//             <option value="PAID">PAID</option>
//           </select>
//           <button type="submit">➕ Add Payroll</button>

//           {error && <p style={{ color: 'red', marginTop: '0.5rem' }}>{error}</p>}
//         </form>
//       )}

//       <table>
//         <thead>
//           <tr>
//             {(user.role !== 'EMPLOYEE') && <th>Emp ID</th>}
//             {(user.role !== 'EMPLOYEE') && <th>Emp Name</th>}
//             <th>Month</th>
//             <th>Base Salary</th>
//             <th>Deductions</th>
//             <th>Net Salary</th>
//             <th>Status</th>
//             {(user.role === 'HR' || user.role === 'ADMIN') && <th>Action</th>}
//           </tr>
//         </thead>
//         <tbody>
//           {payrolls.map((p) => (
//             <tr key={p.id}>
//               {(user.role !== 'EMPLOYEE') && <td>{p.employeeId}</td>}
//               {(user.role !== 'EMPLOYEE') && <td>{p.employeeName}</td>}
//               <td>{p.salaryMonth}</td>
//               <td>₹{p.baseSalary}</td>
//               <td>₹{p.deductions}</td>
//               <td>₹{p.netSalary}</td>
//               <td>{p.paymentStatus}</td>
//               {(user.role === 'HR' || user.role === 'ADMIN') && (
//                 <td>
//                   {p.paymentStatus === 'PENDING' && (
//                     <button onClick={() => markAsPaid(p.id)}>Mark as Paid</button>
//                   )}
//                 </td>
//               )}
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default PayrollPage;



















import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const PayrollPage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [payrolls, setPayrolls] = useState([]);
  const [form, setForm] = useState({
    employeeId: '',
    salaryMonth: '',
    baseSalary: '',
    deductions: '',
    paymentStatus: 'PENDING',
  });

  const fetchPayrolls = async () => {
    try {
      const url =
        user.role === 'ADMIN' || user.role === 'FINANCE'
          ? '/payroll'
          : `/payroll/employee/${user.id}`;

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setPayrolls(res.data);
    } catch (err) {
      console.error('❌ Failed to fetch payroll data:', err);
    }
  };

  const markAsPaid = async (id) => {
    try {
      await axios.put(
        `/payroll/${id}/pay`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPayrolls();
    } catch (err) {
      console.error('❌ Failed to mark payroll as paid:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const netSalary = parseFloat(form.baseSalary) - parseFloat(form.deductions);

      const payload = {
        employeeId: parseInt(form.employeeId),
        salaryMonth: form.salaryMonth,
        baseSalary: parseFloat(form.baseSalary),
        deductions: parseFloat(form.deductions),
        netSalary,
        paymentStatus: form.paymentStatus,
      };

      await axios.post('/payroll', payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setForm({
        employeeId: '',
        salaryMonth: '',
        baseSalary: '',
        deductions: '',
        paymentStatus: 'PENDING',
      });

      fetchPayrolls();
    } catch (err) {
      console.error('❌ Failed to add payroll record:', err);
    }
  };

  useEffect(() => {
    fetchPayrolls();
  }, []);

  return (
    <div className="container">
      <h2>Payroll Management</h2>

      {(user.role === 'ADMIN' || user.role === 'HR' || user.role === 'FINANCE') && (
        <form onSubmit={handleSubmit} className="payroll-form">
          <input
            type="number"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            placeholder="Enter Employee ID"
            required
          />
          <input
            type="text"
            placeholder="Salary Month"
            value={form.salaryMonth}
            onChange={(e) => setForm({ ...form, salaryMonth: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Base Salary"
            value={form.baseSalary}
            onChange={(e) => setForm({ ...form, baseSalary: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Deductions"
            value={form.deductions}
            onChange={(e) => setForm({ ...form, deductions: e.target.value })}
            required
          />
          <select
            value={form.paymentStatus}
            onChange={(e) => setForm({ ...form, paymentStatus: e.target.value })}
          >
            <option value="PENDING">PENDING</option>
            <option value="PAID">PAID</option>
          </select>
          <button type="submit">➕ Add Payroll</button>
        </form>
      )}

      <table>
        <thead>
          <tr>
            {(user.role !== 'EMPLOYEE') && <th>Emp ID</th>}
            {(user.role !== 'EMPLOYEE') && <th>Emp Name</th>}
            <th>Month</th>
            <th>Base Salary</th>
            <th>Deductions</th>
            <th>Net Salary</th>
            <th>Status</th>
            {(user.role === 'HR' || user.role === 'ADMIN') && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {payrolls.map((p) => (
            <tr key={p.id}>
              {(user.role !== 'EMPLOYEE') && <td>{p.employeeId}</td>}
              {(user.role !== 'EMPLOYEE') && <td>{p.employeeName}</td>}
              <td>{p.salaryMonth}</td>
              <td>₹{p.baseSalary}</td>
              <td>₹{p.deductions}</td>
              <td>₹{p.netSalary}</td>
              <td>{p.paymentStatus}</td>
              {(user.role === 'HR' || user.role === 'ADMIN') && (
                <td>
                  {p.paymentStatus === 'PENDING' && (
                    <button onClick={() => markAsPaid(p.id)}>Mark as Paid</button>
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

export default PayrollPage;
