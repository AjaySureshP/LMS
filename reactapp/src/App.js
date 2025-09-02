// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Employees from './pages/Employees';
import LeaveRequests from './pages/LeaveRequests';
import ApplyLeave from './pages/ApplyLeave';
import EmployeeDetails from './components/EmployeeDetails';
import LeaveRequestDetails from './components/LeaveRequestDetails';
import './App.css';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/employees/:id" element={<EmployeeDetails />} />
      <Route path="/leaves" element={<LeaveRequests />} />
      <Route path="/leaves/:id" element={<LeaveRequestDetails />} />
      <Route path="/apply-leave" element={<ApplyLeave />} />
      {/* Fallback */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
