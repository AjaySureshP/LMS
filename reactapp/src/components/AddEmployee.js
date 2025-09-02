import React, { useState } from "react";
import axios from "axios";

export default function AddEmployee() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    department: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      await axios.post(
        "https://ide-ccbefaffadbdbcefbbffacfccb.premiumproject.examly.io/proxy/8080/api/employees",
        formData
      );
      setMessage("✅ Employee created successfully!");
      setFormData({ name: "", email: "", department: "" });
    } catch (error) {
      console.error(error);
      setMessage("❌ Failed to create employee. Try again.");
    }
  };

  return (
    <div className="add-employee-form">
      <h2>Add Employee</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>Department: </label>
          <input
            type="text"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">Create Employee</button>
      </form>

      {message && <p>{message}</p>}
    </div>
  );
}
