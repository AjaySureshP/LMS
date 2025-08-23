import { Link } from 'react-router-dom';
export default function Home(){
 return (
  <div>
   <Link to="/employees" className="button tile">Employees</Link>
   <Link to="/leaves" className="button tile">Leave Requests</Link>
   <Link to="/apply" className="button tile">Apply for Leave</Link>
  </div>
 );
}