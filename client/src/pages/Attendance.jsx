import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

export default function Attendance() {
  const user = JSON.parse(localStorage.getItem("user"));
  const isHR = user.role === "hr";

  const [mine, setMine] = useState([]);
  const [all, setAll] = useState([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const res = await api.get("/attendance/my");
    setMine(res.data);
    if (isHR) {
      const allRes = await api.get("/attendance");
      setAll(allRes.data);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markToday = async () => {
    try {
      await api.post("/attendance/mark");
      setMsg("Attendance marked for today");
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h4>Attendance</h4>
        {msg && <div className="alert alert-info py-2">{msg}</div>}

        <button className="btn btn-success mb-4" onClick={markToday}>
          Mark Attendance for Today
        </button>

        <h6>My Attendance</h6>
        <table className="table table-bordered mb-4">
          <thead className="table-light">
            <tr><th>Date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {mine.length === 0 && (
              <tr><td colSpan="2" className="text-center text-muted">No records yet</td></tr>
            )}
            {mine.map((r) => (
              <tr key={r._id}>
                <td>{r.date}</td>
                <td><span className="badge bg-success">{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>

        {isHR && (
          <>
            <h6>All Employees' Attendance</h6>
            <table className="table table-bordered table-striped">
              <thead className="table-light">
                <tr><th>Employee</th><th>Department</th><th>Date</th><th>Status</th></tr>
              </thead>
              <tbody>
                {all.map((r) => (
                  <tr key={r._id}>
                    <td>{r.employee?.name}</td>
                    <td>{r.employee?.department}</td>
                    <td>{r.date}</td>
                    <td>{r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}
      </div>
    </div>
  );
}