import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../api";

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const isStaff = user.role === "hr" || user.role === "manager";

  const [stats, setStats] = useState({ employees: 0, pendingLeaves: 0, announcements: 0, myDays: 0 });

  useEffect(() => {
    const load = async () => {
      const ann = await api.get("/announcements");
      const mine = await api.get("/attendance/my");
      const next = { announcements: ann.data.length, myDays: mine.data.length, employees: 0, pendingLeaves: 0 };

      if (isStaff) {
        const users = await api.get("/users");
        const leaves = await api.get("/leaves");
        next.employees = users.data.length;
        next.pendingLeaves = leaves.data.filter((l) => l.status === "pending").length;
      } else {
        const myLeaves = await api.get("/leaves/my");
        next.pendingLeaves = myLeaves.data.filter((l) => l.status === "pending").length;
      }
      setStats(next);
    };
    load();
  }, []);

  const Card = ({ title, value, color, to }) => (
    <div className="col-md-3 mb-3">
      <Link to={to} className="text-decoration-none">
        <div className={`card text-white bg-${color} shadow-sm`}>
          <div className="card-body">
            <h6 className="card-title">{title}</h6>
            <h2 className="mb-0">{value}</h2>
          </div>
        </div>
      </Link>
    </div>
  );

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h4>Welcome, {user.name}</h4>
        <p className="text-muted">You are logged in as <b>{user.role}</b>.</p>

        <div className="row mt-4">
          {isStaff && <Card title="Total Employees" value={stats.employees} color="primary" to="/employees" />}
          <Card title={isStaff ? "Pending Leave Requests" : "My Pending Leaves"} value={stats.pendingLeaves} color="warning" to="/leaves" />
          <Card title="My Attendance Days" value={stats.myDays} color="success" to="/attendance" />
          <Card title="Announcements" value={stats.announcements} color="info" to="/announcements" />
        </div>
      </div>
    </div>
  );
}