import React, { useEffect, useState } from 'react';

export default function LeaveRequestList() {
  const [statusFilter, setStatusFilter] = useState('All');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/leaves')
      .then(r => r.json())
      .then(d => { setData(d || []); setLoading(false); })
      .catch(() => { setData([]); setLoading(false); });
  }, []);

  const filtered = statusFilter === 'All' ? data : data.filter(l => l.status === statusFilter);

  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '8px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      padding: '24px',
      textAlign: 'center',
      maxWidth: '600px',
      margin: '0 auto'
    }}>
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
      
      {loading ? <p>Loading...</p> : filtered.length === 0 ? <p style={{ color: '#666', fontSize: '14px', margin: 0 }}>No leave requests.</p> : (
        <table style={{ width: '100%', textAlign: 'left' }}>
          <thead><tr><th>Employee</th><th>Type</th><th>Start</th><th>End</th><th>Status</th></tr></thead>
          <tbody>
            {filtered.map(l => <tr key={l.id}><td>{l.employeeId}</td><td>{l.leaveType}</td><td>{l.startDate}</td><td>{l.endDate}</td><td>{l.status}</td></tr>)}
          </tbody>
        </table>
      )}
    </div>
  );
}