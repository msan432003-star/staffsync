import { Link, NavLink, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const staff = user.role === "hr" || user.role === "manager";

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand navbar-dark navbar-custom px-3">
      <Link className="navbar-brand fw-bold" to="/dashboard">StaffSync</Link>
      <div className="navbar-nav me-auto">
        <NavLink className="nav-link" to="/dashboard">Dashboard</NavLink>
        <NavLink className="nav-link" to="/leaves">Leaves</NavLink>
        <NavLink className="nav-link" to="/attendance">Attendance</NavLink>
        <NavLink className="nav-link" to="/announcements">Announcements</NavLink>
        <NavLink className="nav-link" to="/training">Training</NavLink>
        {staff && <NavLink className="nav-link" to="/employees">Employees</NavLink>}
        <NavLink className="nav-link" to="/profile">My Profile</NavLink>
      </div>
      <span className="text-white me-3">{user.name} ({user.role})</span>
      <button className="btn btn-light btn-sm" onClick={logout}>Logout</button>
    </nav>
  );
}