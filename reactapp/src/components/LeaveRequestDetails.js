import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function LeaveRequestDetails() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/leaves/${id}`);
        if (!res.ok) {
          setError("Leave request not found");
        } else {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        setError("Error loading leave request");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>[Error - You need to specify the message]</p>;
  if (!data) return null;

  return (
    <div>
      <h2>Leave Request Details</h2>
      <div><strong>ID:</strong> {data.id}</div>
      <div><strong>Employee ID:</strong> {data.employeeId}</div>
      <div><strong>Start Date:</strong> {data.startDate}</div>
      <div><strong>End Date:</strong> {data.endDate}</div>
      <div><strong>Type:</strong> {data.leaveType}</div>
      <div><strong>Reason:</strong> {data.reason}</div>
      <div><strong>Status:</strong> {data.status}</div>
      <div><strong>Applied:</strong> {data.appliedDate}</div>
    </div>
  );
}
