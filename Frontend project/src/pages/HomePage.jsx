import React from 'react';
import { Link } from 'react-router-dom';
import logo from './Logo/Logo_Hr1.png';
import mainImage from './Logo/mainImage-2.png';
import './Styles/Dash.css';

const HomePage = () => {
  return (
    <div>
      <nav>
        <div className="logo">
          <Link to="/">
            <img src={logo} alt="HR Logo" />
          </Link>
          <h2>Human Resource Management System</h2>
        </div>
        <div className="navbar">
          <ul>
            <li><Link to="/signup">Sign Up</Link></li>
            <li><Link to="/signin">Sign In</Link></li>
            <li><Link to="#">About Us</Link></li>
          </ul>
        </div>
      </nav>
      <div className="m">
        <main>
          <div className="left">
            <h2>HR MANAGMENT SYSTEM </h2>
            <p>HRMS, short for human resource management system, is a comprehensive software that offers various tools and processes for effective human resource management through features like recruitment and applicant tracking System (ATS), workforce management, talent management and learning management.</p>
          </div>
          <div className="right">
            <img src={mainImage} alt="Main Visual" />
          </div>
        </main>
        <footer>
          <p>&copy; <b>2024 Sept</b> ExcelR - Hyderabad</p>
        </footer>
      </div>
    </div>
  );
};

export default HomePage;
