import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function EmployeeList() {
  const [state, setState] = useState({ loading: true, error: '', data: [] });

  useEffect(() => {
    let active = true;
    fetch('https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/employees')
      .then(r => r.ok ? r.json() : Promise.reject(new Error('Failed')))
      .then(data => active && setState({ loading: false, error: '', data }))
      .catch(() => active && setState({ loading: false, error: 'Failed to load employees', data: [] }));
    return () => { active = false; };
  }, []);

  if (state.loading) return <p>Loading employees...</p>;
  if (state.error) return <p>{state.error}</p>;

  return (
    <table data-testid="employee-table" className="table">
      <thead><tr><th>Name</th><th>Email</th><th>Department</th></tr></thead>
      <tbody>
        {state.data.map(e => (
          <tr key={e.id}>
            <td><Link to={`/employees/${e.id}`}>{e.name}</Link></td>
            <td>{e.email}</td>
            <td>{e.department}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
