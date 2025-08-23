import { useState } from 'react';
import EmployeeList from '../components/EmployeeList';
import EmployeeDetails from '../components/EmployeeDetails';
export default function Employees(){
 const [sel, setSel] = useState(null);
 return (
  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:16}}>
    <h1>Employees</h1>
   <EmployeeList onSelect={setSel}/>
   <EmployeeDetails emp={sel}/>
  </div>
 );
}