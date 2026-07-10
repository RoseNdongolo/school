import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import StatsChart from "../components/StatsChart";

function Dashboard() {
  const [stats, setStats] = useState({});

  useEffect(() => {
    api.get("reports/dashboard/").then((res) => setStats(res.data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Dashboard</h1>

        <div className="card">Students: {stats.students}</div>
        <div className="card">Teachers: {stats.teachers}</div>
        <div className="card">Attendance: {stats.attendance}</div>
        <div className="card">Results: {stats.results}</div>
        <div className="card">Payments: {stats.payments}</div>

        <StatsChart stats={stats} />
      </div>
    </>
  );
}

export default Dashboard;