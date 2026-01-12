function DashboardStats({ companies }) {
  const total = companies.length;
  const applied = companies.filter(c => c.status === "Applied").length;
  const interview = companies.filter(c => c.status === "Interview").length;
  const selected = companies.filter(c => c.status === "Selected").length;
  const rejected = companies.filter(c => c.status === "Rejected").length;

  const progress =
    total === 0 ? 0 : Math.round((selected / total) * 100);

  return (
    <div style={{ marginBottom: "20px" }}>
      
      <div style={{ display: "flex", gap: "10px" }}>
        <StatCard label="Total" value={total} />
        <StatCard label="Applied" value={applied} />
        <StatCard label="Interview" value={interview} />
        <StatCard label="Selected" value={selected} />
        <StatCard label="Rejected" value={rejected} />
      </div>

      <div style={{ marginTop: "10px", fontWeight: "bold" }}>
        Progress: {progress}% Selected
      </div>

    </div>
  );
}

function StatCard({ label, value }) {
  return (
    <div style={{
      border: "1px solid #ddd",
      padding: "10px",
      width: "120px",
      textAlign: "center",
      borderRadius: "6px",
      background: "#f9fafb"
    }}>
      <h4>{label}</h4>
      <p style={{ fontSize: "20px", fontWeight: "bold" }}>{value}</p>
    </div>
  );
}

export default DashboardStats;
