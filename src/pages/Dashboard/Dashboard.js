import { getUsers } from "../../services/api";
import UserTable from "../../components/UserTable/UserTable";
import SearchBar from "../../components/SearchBar/SearchBar";
import SortControls from "../../components/SortControls/SortControls";
import { useEffect, useState } from "react";
import "./Dashboard.css";


const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: "", direction: "" });

  useEffect(() => {
    const fetchData = async () => {
      const data = await getUsers();
      setUsers(data);
      setFiltered(data);
    };

    fetchData();
  }, []);

  useEffect(() => {
    let data = users.filter(
      (user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    );

    if (sortConfig.key) {
      data.sort((a, b) => {
        const aVal =
          sortConfig.key === "company"
            ? a.company.name
            : a[sortConfig.key];

        const bVal =
          sortConfig.key === "company"
            ? b.company.name
            : b[sortConfig.key];

        if (aVal < bVal) return sortConfig.direction === "asc" ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    setFiltered(data);
  }, [search, sortConfig, users]);

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">User Directory</h1>
    <div className="controls-wrapper">
      <SearchBar search={search} setSearch={setSearch} />
      <SortControls setSortConfig={setSortConfig} />
      </div>

      <UserTable users={filtered} />
    </div>
  );
};

export default Dashboard;