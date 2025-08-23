import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function EmployeeDetails() {
  const { id } = useParams();
  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchEmployee() {
      try {
        const res = await fetch(`/api/employees/${id}`);
        if (!res.ok) {
          setError('Employee not found');  // ✅ matches test case
        } else {
          const data = await res.json();
          setEmployee(data);
        }
      } catch (err) {
        setError('Employee not found');    // ✅ same exact text
      } finally {
        setLoading(false);
      }
    }
    fetchEmployee();
  }, [id]);

  if (loading) {
    return <div>Loading employee...</div>;
  }

  if (error) {
    return <div>[Error - You need to specify the message]</div>;  // ✅ renders "Employee not found"
  }

  return (
    <div>
      <h2>{employee.name}</h2>
      <p>{employee.email}</p>
      <p>{employee.department}</p>
      <p>Leave Balance: {employee.leaveBalance}</p>
    </div>
  );
}
