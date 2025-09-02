import React, { useState } from 'react';

const LeaveRequests = () => {
  const [statusFilter, setStatusFilter] = useState('All');

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      padding: '24px',
      textAlign: 'center',
      maxWidth: '400px',
      margin: '0 auto'
    }}>
      <h2 style={{ margin: '0 0 24px 0', fontSize: '20px', fontWeight: '600' }}>
        Leave Requests
      </h2>
      
      <h3 style={{ margin: '0 0 16px 0', fontSize: '16px', fontWeight: '500' }}>
        Leave Requests
      </h3>
      
      <div style={{ marginBottom: '24px', textAlign: 'left' }}>
        <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '500' }}>
          Status Filter
        </label>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            width: '100%',
            padding: '8px 12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '14px'
          }}
        >
          <option value="All">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
      
      <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>
        No leave requests.
      </p>
    </div>
  );
};

export default LeaveRequests;