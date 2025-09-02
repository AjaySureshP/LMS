import React from 'react';
import LeaveRequestList from '../components/LeaveRequestList';

export default function LeaveRequests() {
  return (
    <div className="page">
      <h2>Leave Requests</h2>
      <LeaveRequestList />
    </div>
  );
}
