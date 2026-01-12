import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import AddCompanyForm from "../components/AddCompanyForm";
import CompanyList from "../components/CompanyList";
import DashboardStats from "../components/DashboardStats";

function Dashboard() {
  const [companies, setCompanies] = useState(() => {
    const saved = localStorage.getItem("companies");
    return saved ? JSON.parse(saved) : [];
  });

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sortBy, setSortBy] = useState("latest");

  useEffect(() => {
    localStorage.setItem("companies", JSON.stringify(companies));
  }, [companies]);

  // 🔍 Search + Filter
  const filteredCompanies = companies.filter((c) => {
    const matchesSearch = c.company
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || c.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  // 🔀 Sorting
  const sortedCompanies = [...filteredCompanies].sort((a, b) => {
    if (sortBy === "latest") return b.id - a.id;
    if (sortBy === "deadline")
      return new Date(a.deadline) - new Date(b.deadline);
    if (sortBy === "status")
      return a.status.localeCompare(b.status);
    return 0;
  });

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
          maxWidth: "900px",
          margin: "0 auto",
          background: "#f8fafc",
          minHeight: "100vh",
        }}
      >
        <h1>Dashboard</h1>

        {/* Stats */}
        <DashboardStats companies={companies} />

        {/* Search, Filter, Sort */}
        <div style={{ marginBottom: "20px" }}>
          <input
            placeholder="Search company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option>All</option>
            <option>Applied</option>
            <option>Interview</option>
            <option>Selected</option>
            <option>Rejected</option>
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ marginLeft: "10px" }}
          >
            <option value="latest">Latest</option>
            <option value="deadline">Deadline</option>
            <option value="status">Status</option>
          </select>
        </div>

        <AddCompanyForm setCompanies={setCompanies} />

        <CompanyList
          companies={sortedCompanies}
          setCompanies={setCompanies}
        />
      </div>
    </>
  );
}

export default Dashboard;
