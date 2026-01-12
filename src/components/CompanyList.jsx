function CompanyList({ companies, setCompanies }) {

  function deleteCompany(id) {
    const updated = companies.filter((c) => c.id !== id);
    setCompanies(updated);
  }

  function updateStatus(id, newStatus) {
    const updated = companies.map((c) =>
      c.id === id ? { ...c, status: newStatus } : c
    );
    setCompanies(updated);
  }

  function editCompany(id, newName, newRole) {
    const updated = companies.map((c) =>
      c.id === id ? { ...c, company: newName, role: newRole } : c
    );
    setCompanies(updated);
  }
  function getDaysLeft(date) {
  const today = new Date();
  const deadline = new Date(date);
  const diff = Math.ceil((deadline - today) / (1000 * 60 * 60 * 24));
  return diff;
}


  return (
    <div style={{ border: "1px solid #ddd", padding: "16px" }}>
      <h3>Applications</h3>

      {companies.length === 0 ? (
        <p>No applications yet.</p>
      ) : (
        <ul>
          {companies.map((c) => (
            <li key={c.id} style={{ background: "white",
    padding: "12px",
    borderRadius: "6px",
    marginBottom: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center" }}>
              <div>
  <strong>{c.company}</strong> - {c.role}
  <div style={{ fontSize: "12px", color: "#555",background: getDaysLeft(c.deadline) <= 3 ? "#fee2e2" : "white",
}}>
    Deadline: {c.deadline} | Days left: {getDaysLeft(c.deadline)}
  </div>
</div>


              <button
                onClick={() => {
                  const newName = prompt("Enter new company name:", c.company);
                  const newRole = prompt("Enter new role:", c.role);

                  if (newName && newRole) {
                    editCompany(c.id, newName, newRole);
                  }
                }}
              >
                Edit
              </button>

              <select
                value={c.status}
                onChange={(e) => updateStatus(c.id, e.target.value)}
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>

              <button onClick={() => deleteCompany(c.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CompanyList;
