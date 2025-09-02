import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="card">
      <h1>Leave Management System</h1>
      <nav className="menu">
        <Link to="/employees" className="btn">Employees</Link>
        <Link to="/leaves" className="btn">Leave Requests</Link>
        <Link to="/apply-leave" className="btn">Apply for Leave</Link>
      </nav>
    </div>
  );
}
