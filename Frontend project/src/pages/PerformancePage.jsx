import React, { useEffect, useState } from 'react';
import axios from '../api/axios';

const PerformancePage = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const [reviews, setReviews] = useState([]);
  const [form, setForm] = useState({
    employeeId: '',
    reviewer: user?.name || '', // Auto-fill reviewer name
    period: '',
    goal: '',
    feedback: '',
    rating: 3,
  });

  // Fetch reviews from backend
  const fetchReviews = async () => {
    try {
      const url =
        user.role === 'EMPLOYEE'
          ? `/performance/employee/${user.id}`
          : '/performance';

      const res = await axios.get(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setReviews(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load performance reviews.');
    }
  };

  // Handle form submit
  const submitReview = async (e) => {
    e.preventDefault();

    try {
      const reviewData = {
        ...form,
        reviewer: user.name, // ensure reviewer name is submitted
      };

      await axios.post('/performance', reviewData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setForm({
        employeeId: '',
        reviewer: user.name,
        period: '',
        goal: '',
        feedback: '',
        rating: 3,
      });

      fetchReviews();
    } catch (err) {
      console.error(err);
      alert('Failed to submit review.');
    }
  };

  useEffect(() => {
    fetchReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="container">
      <h2>Performance Reviews</h2>

      {(user.role === 'HR' || user.role === 'ADMIN') && (
        <form onSubmit={submitReview} style={{ marginBottom: '2rem' }}>
          <input
            placeholder="Employee ID"
            value={form.employeeId}
            onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
            required
          />
          <input
            placeholder="Review Period (e.g. Q2 2025)"
            value={form.period}
            onChange={(e) => setForm({ ...form, period: e.target.value })}
            required
          />
          <input
            placeholder="Goals"
            value={form.goal}
            onChange={(e) => setForm({ ...form, goal: e.target.value })}
            required
          />
          <textarea
            placeholder="Feedback"
            value={form.feedback}
            onChange={(e) => setForm({ ...form, feedback: e.target.value })}
          />
          <input
            type="number"
            min="1"
            max="5"
            value={form.rating}
            onChange={(e) =>
              setForm({ ...form, rating: parseInt(e.target.value) })
            }
            required
          />
          <button type="submit">Submit Review</button>
        </form>
      )}

      <h3>{user.role === 'EMPLOYEE' ? 'My Reviews' : 'All Reviews'}</h3>

      <table>
        <thead>
          <tr>
            <th>Employee ID</th>
            <th>Reviewer</th>
            <th>Period</th>
            <th>Goals</th>
            <th>Feedback</th>
            <th>Rating</th>
          </tr>
        </thead>
        <tbody>
          {reviews.length > 0 ? (
            reviews.map((r) => (
              <tr key={r.id}>
                <td>{r.employeeId}</td>
                <td>{r.reviewer}</td>
                <td>{r.period}</td>
                <td>{r.goal}</td>
                <td>{r.feedback}</td>
                <td>{r.rating}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6" align="center">
                No performance reviews found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default PerformancePage;
