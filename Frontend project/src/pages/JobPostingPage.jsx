import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const JobPostingPage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'OPEN',
  });

  const fetchJobs = async () => {
    try {
      const res = await axios.get('/jobs', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setJobs(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load jobs.');
    }
  };

  const postJob = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/jobs', form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setForm({ title: '', description: '', status: 'OPEN' });
      fetchJobs();
    } catch (err) {
      alert('Failed to post job.');
    }
  };

  const applyToJob = async (jobId) => {
    try {
      await axios.post(
        `/applications`,
        { jobId, employeeId: user.id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert('Application submitted!');
    } catch (err) {
      alert('You may have already applied.');
    }
  };

  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line
  }, []);

  return (
    <div className="container">
      <h2>Job Openings</h2>

      {(user.role === 'HR' || user.role === 'ADMIN') && (
        <form onSubmit={postJob}>
          <input
            placeholder="Job Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            placeholder="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option value="OPEN">OPEN</option>
            <option value="CLOSED">CLOSED</option>
          </select>
          <button type="submit">Post Job</button>
        </form>
      )}

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Description</th>
            <th>Status</th>
            {user.role === 'EMPLOYEE' && <th>Action</th>}
          </tr>
        </thead>
        <tbody>
          {jobs.map((j) => (
            <tr key={j.id}>
              <td>{j.title}</td>
              <td>{j.description}</td>
              <td>{j.status}</td>
              {user.role === 'EMPLOYEE' && j.status === 'OPEN' && (
                <td>
                  <button onClick={() => applyToJob(j.id)}>Apply</button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobPostingPage;
