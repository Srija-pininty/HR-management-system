import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const ApplicantPage = () => {
  const [applicants, setApplicants] = useState([]);
  const token = localStorage.getItem('token');

  const fetchApplicants = async () => {
    const res = await axios.get('/applicants', {
      headers: { Authorization: `Bearer ${token}` },
    });
    setApplicants(res.data);
  };

  useEffect(() => {
    fetchApplicants();
  }, []);

  return (
    <div className="container">
      <h2>Applicants</h2>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Resume</th>
            <th>Job Title</th>
          </tr>
        </thead>
        <tbody>
          {applicants.map((a) => (
            <tr key={a.id}>
              <td>{a.name}</td>
              <td>{a.email}</td>
              <td><a href={a.resumeUrl} target="_blank" rel="noreferrer">View</a></td>
              <td>{a.jobPosting?.title}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ApplicantPage;
