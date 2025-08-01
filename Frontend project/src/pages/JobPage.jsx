import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const JobPage = () => {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({
    title: '',
    department: '',
    location: '',
    description: '',
  });

  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const fetchJobs = async () => {
    const res = await axios.get('/jobs');
    setJobs(res.data);
  };

  const postJob = async (e) => {
    e.preventDefault();
    await axios.post('/jobs', form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setForm({ title: '', department: '', location: '', description: '' });
    fetchJobs();
  };

  const apply = async (jobId) => {
    const name = prompt('Enter your name');
    const email = prompt('Enter your email');
    const resumeUrl = prompt('Paste your resume link (Google Drive, etc)');
    await axios.post('/applicants', {
      name,
      email,
      resumeUrl,
      jobPosting: { id: jobId },
    });
    alert('Application submitted!');
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <div className="container">
      <h2>Job Openings</h2>

      {(user?.role === 'HR' || user?.role === 'ADMIN' || user?.role === 'FINANCE') && (
        <form onSubmit={postJob}>
          <input
            placeholder="Job Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <input
            placeholder="Department"
            value={form.department}
            onChange={(e) => setForm({ ...form, department: e.target.value })}
            required
          />
          <input
            placeholder="Location"
            value={form.location}
            onChange={(e) => setForm({ ...form, location: e.target.value })}
            required
          />
          <textarea
            placeholder="Job Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <button type="submit">Add Job</button>
        </form>
      )}

      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Dept</th>
            <th>Location</th>
            <th>Description</th>
            <th>Apply</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((j) => (
            <tr key={j.id}>
              <td>{j.title}</td>
              <td>{j.department}</td>
              <td>{j.location}</td>
              <td>{j.description}</td>
              <td>
                {user?.role === 'EMPLOYEE' && (
                  <button onClick={() => apply(j.id)}>Apply</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default JobPage;
