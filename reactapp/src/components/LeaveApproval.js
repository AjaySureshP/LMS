import React, { useState } from 'react';

export default function LeaveApproval({ leaveId }) {
  const [managerId, setManagerId] = useState('');
  const [status, setStatus] = useState('Approved');
  const [comments, setComments] = useState('');
  const [msg, setMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    setMsg('');
    if (!managerId) {
      setMsg('Manager ID required');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch(`https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/leaves/${leaveId}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, reviewedBy: Number(managerId), comments })
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({ message: 'Error' }));
        setMsg(body.message || 'Error');
      } else {
        setMsg('Leave request updated');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <label htmlFor="mid">Manager ID</label>
      <input id="mid" value={managerId} onChange={e => setManagerId(e.target.value)} />
      <label>Status</label>
      <select data-testid="status-select" value={status} onChange={e => setStatus(e.target.value)}>
        <option>Approved</option>
        <option>Rejected</option>
        <option>Pending</option>
      </select>
      <label>Comments</label>
      <input value={comments} onChange={e => setComments(e.target.value)} />
      <button onClick={submit} disabled={submitting}>Submit</button>
      {msg && <div>{msg}</div>}
    </div>
  );
}
