import React from 'react';
import EmployeeList from '../components/EmployeeList';
import AddEmployee from '../components/AddEmployee';

export default function Employees() {
  return (
    <div className="page">
      <h2>Employees</h2>
      <AddEmployee />
      <EmployeeList />
    </div>
  );
}
