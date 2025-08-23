import React, { useEffect, useState } from "react";

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEmployees() {
      try {
        const res = await fetch("/api/employees");
        if (!res.ok) {
          throw new Error("Failed to load employees");
        }
        const data = await res.json();
        setEmployees(data);
      } catch (err) {
        setError("Failed to load employees");
      } finally {
        setLoading(false);
      }
    }
    fetchEmployees();
  }, []);

  if (loading) return <p>Loading employees...</p>;
  if (error) return <p>[Error - You need to specify the message]</p>;

  return (
    <table data-testid="employee-table" border="1" cellPadding="6">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Department</th>
          <th>Manager</th>
          <th>Leave Balance</th>
        </tr>
      </thead>
      <tbody>
        {employees.map((e) => (
          <tr key={e.id}>
            <td>{e.id}</td>
            <td>{e.name}</td>
            <td>{e.email}</td>
            <td>{e.department}</td>
            <td>{e.isManager ? "Yes" : "No"}</td>
            <td>{e.leaveBalance}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
