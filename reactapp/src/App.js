import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Employees from './pages/Employees';
import LeaveRequests from './pages/LeaveRequests';
import ApplyLeave from './pages/ApplyLeave';
import EmployeeDetails from './components/EmployeeDetails';
import LeaveRequestDetails from './components/LeaveRequestDetails';
import './App.css';

function App() {
  return (
    <div className="app-wrapper">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/employees/:id" element={<EmployeeDetails />} />
        <Route path="/leaves" element={<LeaveRequests />} />
        <Route path="/leaves/:id" element={<LeaveRequestDetails />} />
        <Route path="/apply-leave" element={<ApplyLeave />} />
      </Routes>
    </div>
  );
}

export default App;
