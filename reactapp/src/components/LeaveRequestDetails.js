import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function LeaveRequestDetails() {
  const { id } = useParams();
  const [state, setState] = useState({ loading: true, notFound: false, data: null });

useEffect(() => {
  fetch(`https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/leaves/${id}`)
    .then(r => {
      if (!r.ok) throw new Error("Not found");
      return typeof r.json === "function" ? r.json() : Promise.resolve({});
    })
    .then(data => setState({ loading: false, notFound: false, data }))
    .catch(() => setState({ loading: false, notFound: true, data: null }));
}, [id]);


  if (state.loading) return <p>Loading...</p>;
  if (state.notFound) return <p>Leave request not found</p>;

  const lr = state.data;
  return (
    <div>
      <h3>Leave Request Details</h3>
      <p>Employee ID: {lr.employeeId}</p>
      <p>Start: {lr.startDate}</p>
      <p>End: {lr.endDate}</p>
      <p>Type: {lr.leaveType}</p>
      <p>Status: {lr.status}</p>
      {lr.comments && <p>Comments: {lr.comments}</p>}
    </div>
  );
}
