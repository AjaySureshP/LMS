// src/components/LeaveRequestForm.js
import React, { useEffect, useState } from "react";

export default function LeaveRequestForm({ employeeId }) {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employeeId: employeeId || "",
    startDate: "",
    endDate: "",
    leaveType: "",
    reason: "",
  });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Load employees for dropdown
  useEffect(() => {
    async function fetchEmployees() {
      try {
        const res = await fetch("/employees");
        if (res.ok) {
          const data = await res.json();
          setEmployees(data);
        }
      } catch (err) {
        console.error("Failed to load employees");
      }
    }
    fetchEmployees();
  }, []);

  const validate = () => {
    const errs = {};
    const today = new Date().toISOString().split("T")[0];
    if (!form.employeeId) errs.employeeId = "Employee is required";
    if (!form.startDate) errs.startDate = "Start date is required";
    else if (form.startDate < today) errs.startDate = "Start date cannot be in the past";
    if (!form.endDate) errs.endDate = "End date is required";
    else if (form.endDate < form.startDate) errs.endDate = "End date cannot be before start date";
    if (!form.leaveType) errs.leaveType = "Leave type is required";
    if (!form.reason) errs.reason = "Reason is required";
    return errs;
  };

  const handleSubmit = async () => {
    setErrors({});
    setMessage("");
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/leaves", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setMessage(data.message || "Failed to submit");
      } else {
        setMessage("Leave request submitted");
        setForm({
          employeeId: employeeId || "",
          startDate: "",
          endDate: "",
          leaveType: "",
          reason: "",
        });
      }
    } catch (err) {
      setMessage("Network error");
    } finally {
      setLoading(false);
    }
  };

 return (
 <div>
 <h2>Apply for Leave</h2>
 <div>
 <label>
 Employee
 <select
 value={form.employeeId}
 onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
 >
 <option value="">-- Select Employee --</option>
 {employees.map((emp) => (
 <option key={emp.id} value={emp.id}>
 {emp.name}
 </option>
 ))}
 </select>
 </label>
 {errors.employeeId && <span>{errors.employeeId}</span>}
 </div>

 <div>
 <label>
 Start Date
 <input
 data-testid="start-date-input"
 type="date"
 value={form.startDate}
 onChange={(e) => setForm({ ...form, startDate: e.target.value })}
 />
 </label>
 {errors.startDate && <span>{errors.startDate}</span>}
 </div>

 <div>
 <label>
 End Date
 <input
 data-testid="end-date-input"
 type="date"
 value={form.endDate}
 onChange={(e) => setForm({ ...form, endDate: e.target.value })}
 />
 </label>
 {errors.endDate && <span>{errors.endDate}</span>}
 </div>

 <div>
 <label>
 Leave Type
 <select
 data-testid="leave-type-select"
 value={form.leaveType}
 onChange={(e) => setForm({ ...form, leaveType: e.target.value })}
 >
 <option value="">-- Select Type --</option>
 <option value="Vacation">Vacation</option>
 <option value="Sick">Sick</option>
 <option value="Other">Other</option>
 </select>
 </label>
 {errors.leaveType && <span>{errors.leaveType}</span>}
 </div>

 <div>
 <label>
 Reason
 <textarea
 data-testid="reason-input"
 value={form.reason}
 onChange={(e) => setForm({ ...form, reason: e.target.value })}
 />
 </label>
 {errors.reason && <span>{errors.reason}</span>}
 </div>

 <button onClick={handleSubmit} disabled={loading}>
 {loading ? "Submitting..." : "Submit"}
 </button>

 {message && <p>{message}</p>}
 </div>
 );
}