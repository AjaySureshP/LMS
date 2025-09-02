import React, { useEffect, useState } from 'react';

const emptyForm = {
  employeeId: '',
  startDate: '',
  endDate: '',
  leaveType: '',
  reason: ''
};

export default function LeaveRequestForm({ employeeId }) {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ ...emptyForm, employeeId: employeeId || '' });
  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/employees')
      .then(r => r.ok ? r.json() : [])
      .then(setEmployees)
      .catch(() => setEmployees([]));
  }, []);

  const validate = () => {
    const e = {};
    const today = new Date().toISOString().slice(0,10);
    if (!form.employeeId) e.employeeId = 'Employee is required';
    if (!form.startDate) e.startDate = 'Start date is required';
    if (!form.endDate) e.endDate = 'End date is required';
    if (form.startDate && form.startDate < today) e.startPast = 'Start date cannot be in the past';
    if (form.startDate && form.endDate && form.startDate > form.endDate) e.dateOrder = 'Start must be before or equal to end';
    if (!form.leaveType) e.leaveType = 'Leave type is required';
    if (!form.reason) e.reason = 'Reason is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    
    setSubmitting(true);
    setMsg('');
    
    try {
      const response = await fetch('https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/leaves', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      
      if (response.ok) {
        setForm({ ...emptyForm, employeeId: employeeId || '' });
        setErrors({});
        setMsg('Leave request submitted successfully!');
      } else {
        const error = await response.json();
        setMsg(error.message);
      }
    } catch (error) {
      setMsg('Fail');
    }
    setSubmitting(false);
  };

  

   return (
    <form onSubmit={onSubmit} className="form">
      <label>Employee</label>
      <select
        value={form.employeeId}
        onChange={e => setForm({ ...form, employeeId: e.target.value })}
      >
        <option value="">Select Employee</option>
        {employees.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
      </select>
      {errors.employeeId && <span>{errors.employeeId}</span>}

      <label>Start Date</label>
      <input data-testid="start-date-input" type="date"
             value={form.startDate}
             onChange={e => setForm({ ...form, startDate: e.target.value })} />
      {errors.startDate && <span>{errors.startDate}</span>}
      {errors.startPast && <span>{errors.startPast}</span>}

      <label>End Date</label>
      <input data-testid="end-date-input" type="date"
             value={form.endDate}
             onChange={e => setForm({ ...form, endDate: e.target.value })} />
      {errors.endDate && <span>{errors.endDate}</span>}
      {errors.dateOrder && <span>{errors.dateOrder}</span>}

      <label>Leave Type</label>
      <select data-testid="leave-type-select"
              value={form.leaveType}
              onChange={e => setForm({ ...form, leaveType: e.target.value })}>
        <option value="">Select Leave Type</option>
        <option value="Sick">Sick</option>
        <option value="Vacation">Vacation</option>
        <option value="Personal">Personal</option>
      </select>
      {errors.leaveType && <span>{errors.leaveType}</span>}

      <label>Reason</label>
      <textarea data-testid="reason-input"
        value={form.reason}
        onChange={e => setForm({ ...form, reason: e.target.value })}/>
      {errors.reason && <span>{errors.reason}</span>}

      {msg && <div>{msg}</div>}
      <button type="submit" disabled={submitting}>Apply</button>
    </form>
  );
}