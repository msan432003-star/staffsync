import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

const empty = { type: "Casual", fromDate: "", toDate: "", reason: "" };

const badge = (status) =>
  status === "approved" ? "bg-success" : status === "rejected" ? "bg-danger" : "bg-warning text-dark";

export default function Leaves() {
  const user = JSON.parse(localStorage.getItem("user"));
  const canApprove = user.role === "hr" || user.role === "manager";

  const [form, setForm] = useState(empty);
  const [myLeaves, setMyLeaves] = useState([]);
  const [allLeaves, setAllLeaves] = useState([]);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const mine = await api.get("/leaves/my");
    setMyLeaves(mine.data);
    if (canApprove) {
      const all = await api.get("/leaves");
      setAllLeaves(all.data);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleApply = async (e) => {
    e.preventDefault();
    try {
      await api.post("/leaves", form);
      setMsg("Leave request submitted");
      setForm(empty);
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const updateStatus = async (id, status) => {
    await api.put(`/leaves/${id}`, { status });
    setMsg(`Leave ${status}`);
    load();
  };

  const fmt = (d) => new Date(d).toLocaleDateString("en-GB");

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h4>Leave Management</h4>
        {msg && <div className="alert alert-info py-2">{msg}</div>}

        <form onSubmit={handleApply} className="card p-3 mb-4">
          <h6>Apply for Leave</h6>
          <div className="row g-2">
            <div className="col-md-3">
              <select className="form-select" name="type" value={form.type} onChange={handleChange}>
                <option>Casual</option>
                <option>Sick</option>
                <option>Annual</option>
                <option>Other</option>
              </select>
            </div>
            <div className="col-md-3">
              <input type="date" className="form-control" name="fromDate"
                value={form.fromDate} onChange={handleChange} required />
            </div>
            <div className="col-md-3">
              <input type="date" className="form-control" name="toDate"
                value={form.toDate} onChange={handleChange} required />
            </div>
            <div className="col-md-3">
              <input className="form-control" name="reason" placeholder="Reason"
                value={form.reason} onChange={handleChange} required />
            </div>
            <div className="col-12">
              <button className="btn btn-primary">Submit</button>
            </div>
          </div>
        </form>

        <h6>My Leave Requests</h6>
        <table className="table table-bordered mb-4">
          <thead className="table-light">
            <tr><th>Type</th><th>From</th><th>To</th><th>Reason</th><th>Status</th></tr>
          </thead>
          <tbody>
            {myLeaves.length === 0 && <tr><td colSpan="5" className="text-center text-muted">No requests yet</td></tr>}
            {myLeaves.map((l) => (
              <tr key={l._id}>
                <td>{l.type}</td>
                <td>{fmt(l.fromDate)}</td>
                <td>{fmt(l.toDate)}</td>
                <td>{l.reason}</td>
                <td><span className={`badge ${badge(l.status)}`}>{l.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>

        {canApprove && (
          <>
            <h6>All Leave Requests (approve or reject)</h6>
            <table className="table table-bordered table-striped">
              <thead className="table-light">
                <tr><th>Employee</th><th>Type</th><th>From</th><th>To</th><th>Reason</th><th>Status</th><th>Action</th></tr>
              </thead>
              <tbody>
                {allLeaves.map((l) => (
                  <tr key={l._id}>
                    <td>{l.employee?.name}</td>
                    <td>{l.type}</td>
                    <td>{fmt(l.fromDate)}</td>
                    <td>{fmt(l.toDate)}</td>
                    <td>{l.reason}</td>
                    <td><span className={`badge ${badge(l.status)}`}>{l.status}</span></td>
                    <td>
                      {l.status === "pending" && (
                        <>
                          <button className="btn btn-sm btn-success me-2"
                            onClick={() => updateStatus(l._id, "approved")}>Approve</button>
                          <button className="btn btn-sm btn-danger"
                            onClick={() => updateStatus(l._id, "rejected")}>Reject</button>
                        </>
                      )}
                    </td>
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