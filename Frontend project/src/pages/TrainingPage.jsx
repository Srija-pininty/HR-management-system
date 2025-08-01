import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const TrainingPage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [trainings, setTrainings] = useState([]);
  const [form, setForm] = useState({
    employeeId: '',
    title: '',
    description: '',
  });

  const fetchTrainings = async () => {
    try {
      const url =
        user.role === 'EMPLOYEE'
          ? `/training/employee/${user.id}`
          : '/training';

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTrainings(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load training data.');
    }
  };

  const assignTraining = async (e) => {
    e.preventDefault();
    try {
      const requestPayload = {
        employeeId: parseInt(form.employeeId), // ✅ convert to number
        title: form.title,
        description: form.description,
      };

      await axios.post('/training', requestPayload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setForm({ employeeId: '', title: '', description: '' });
      fetchTrainings();
    } catch (err) {
      console.error(err.response?.data || err.message); // ✅ better debug
      alert('Failed to assign training.');
    }
  };

  const markComplete = async (id) => {
    const url = prompt('Enter certificate URL (optional):');
    try {
      await axios.put(
        `/training/${id}`,
        { status: 'COMPLETED', certificationUrl: url || '' },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchTrainings();
    } catch (err) {
      alert('Failed to update training status.');
    }
  };

  useEffect(() => {
    fetchTrainings();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="container">
      <h2>Training & Development</h2>

      {(user.role === 'HR' || user.role === 'ADMIN') && (
        <form onSubmit={assignTraining}>
          <input
            placeholder="Employee ID"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            required
          />
          <input
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            required
          />
          <button type="submit">Assign Training</button>
        </form>
      )}

      <h3>Training Records</h3>
      <table>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            <th>Certificate</th>
            {user.role === 'EMPLOYEE' && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {trainings.map((t) => (
            <tr key={t.id}>
              <td>{t.employeeId}</td>
              <td>{t.title}</td>
              <td>{t.description}</td>
              <td>{t.status}</td>
              <td>
                {t.certificationUrl ? (
                  <a href={t.certificationUrl} target="_blank" rel="noreferrer">
                    View
                  </a>
                ) : (
                  '-'
                )}
              </td>
              {user.role === 'EMPLOYEE' && t.status !== 'COMPLETED' && (
                <td>
                  <button onClick={() => markComplete(t.id)}>
                    Mark Complete
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TrainingPage;
