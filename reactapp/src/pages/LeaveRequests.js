import { useState } from 'react';
import LeaveRequestList from '../components/LeaveRequestList';
import LeaveRequestDetails from '../components/LeaveRequestDetails';
import LeaveApproval from '../components/LeaveApproval';

export default function LeaveRequests() {
  const [empId, setEmpId] = useState('');
  const [sel, setSel] = useState(null);
  const [managerId, setManagerId] = useState('1'); // simple manager id input

  return (
    <div>
      <h1>Leave Requests</h1>
      <label>Employee ID</label>
      <input
        placeholder="Enter employee id"
        value={empId}
        onChange={(e) => setEmpId(e.target.value)}
      />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 16,
          marginTop: 16,
        }}
      >
        <LeaveRequestList employeeId={empId} onSelect={setSel} />
        <div>
          <LeaveRequestDetails item={sel} />
          <div style={{ marginTop: 12 }} />
          <LeaveApproval
            request={sel}
            managerId={managerId}
            onDone={() => setSel(null)}
          />
        </div>
      </div>
    </div>
  );
}
