// src/components/LeaveApproval.js
import React, { useState } from "react";

export default function LeaveApproval({ leaveId }) {
  const [managerId, setManagerId] = useState("");
  const [status, setStatus] = useState("Approved");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setMessage("");

    if (!managerId) {
      setMessage("Manager ID required");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/leaves/${leaveId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status, reviewedBy: managerId }),
      });

      const data = await res.json();
      if (res.ok) {
        setMessage("Leave request updated");
      } else {
        setMessage(data.message || "Failed to update leave request");
      }
    } catch (err) {
      setMessage("Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div>
        <label>
          Manager ID
          <input
            type="text"
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Status
          <select
            data-testid="status-select"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Approved">Approved</option>
            <option value="Rejected">Rejected</option>
          </select>
        </label>
      </div>
      <button onClick={handleSubmit} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>
      {message && <p>{message}</p>}
    </div>
  );
}
