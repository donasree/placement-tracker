import { useState } from "react";

function AddCompanyForm({ setCompanies }) {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [deadline, setDeadline] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newCompany = {
      id: Date.now(),
      company,
      role,
      status,
      deadline
    };

    setCompanies((prev) => [...prev, newCompany]);

    setCompany("");
    setRole("");
    setStatus("Applied");
    setDeadline("");

  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        placeholder="Company Name"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
      />

      <input
        style={{
    padding: "8px",
    marginRight: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
        placeholder="Role"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        required
      />

      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Applied</option>
        <option>Interview</option>
        <option>Selected</option>
        <option>Rejected</option>
      </select>
      <input
  type="date"
  value={deadline}
  onChange={(e) => setDeadline(e.target.value)}
  style={{
    padding: "8px",
    marginRight: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  }}
  required
/>


      <button 
      style={{
    padding: "8px 12px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  }}
      type="submit">Add</button>
    </form>
  );
}

export default AddCompanyForm;
