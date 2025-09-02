import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function EmployeeDetails() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true, notFound: false, emp: null });

  useEffect(() => {
    fetch(`https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/employees/${id}`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(emp => setState({ loading: false, notFound: false, emp }))
      .catch(() => setState({ loading: false, notFound: true, emp: null }));
  }, [id]);

  if (state.loading) return <p>Loading employee...</p>;
  if (state.notFound) return <p>Employee not found</p>;

  const e = state.emp;
  return (
    <div>
      <h3>{e.name}</h3>
      <p>{e.email}</p>
      <p>Department: {e.department}</p>
      <p>Leave Balance: {e.leaveBalance}</p>
      <p>Manager: {e.isManager ? 'Yes' : 'No'}</p>
    </div>
  );
}
