import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import HomePage from './pages/HomePage';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';
import LeavePage from './pages/LeavePage';
import AttendancePage from './pages/AttendancePage';
import PayrollPage from './pages/PayrollPage';
import PerformancePage from './pages/PerformancePage';
import TrainingPage from './pages/TrainingPage';
import JobPostingPage from './pages/JobPostingPage';
import ReportsPage from './pages/ReportsPage';
import JobPage from './pages/JobPage';
import ApplicantPage from './pages/ApplicantPage';
import ProfilePage from './pages/ProfilePage';
import FinanceDashboard from './pages/finance/FinanceDashboard';
import SelfServicePage from './pages/SelfServicePage';
import PrivateRoute from './components/PrivateRoute';
import EmployeePage from './pages/EmployeePage';
// import './pages/Styles/Random.css'
import './pages/Styles/component.css'






const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/leave" element={<LeavePage />} />
        <Route path="/attendance" element={<AttendancePage />} />
        <Route path="/payroll" element={<PayrollPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/performance" element={<PerformancePage />} />
        <Route path="/employees" element={<EmployeePage />} />
        <Route path="/jobs" element={<JobPage />} />
        <Route path="/finance-dashboard" element={<FinanceDashboard />} />
        <Route path="/applicants" element={<ApplicantPage />} />
        <Route path="/training" element={<TrainingPage />} />
        <Route path="/jobs" element={<JobPostingPage />} />
        <Route path="/selfservicepage" element={<PrivateRoute><SelfServicePage /></PrivateRoute>} />
        <Route path="/reports" element={<ReportsPage />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
