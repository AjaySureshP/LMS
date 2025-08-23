import React from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import Home from './pages/Home';
import Employees from './pages/Employees';
import LeaveRequests from './pages/LeaveRequests';
import ApplyLeave from './pages/ApplyLeave';
import './App.css';

export default function App(){
 const nav = useNavigate();
 return (
  <div className="container">
   <h1 className="h1">Leave Management System</h1>
   <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/employees" element={<Employees/>} />
    <Route path="/leaves" element={<LeaveRequests/>} />
    <Route path="/apply-leave" element={<ApplyLeave/>} />
   </Routes>
   <div style={{marginTop:20}}>
    <Link to="/" className="button" style={{textDecoration:'none',padding:'8px 14px'}}>Home</Link>
   </div>
  </div>
 );
}
