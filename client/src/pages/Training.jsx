import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

const empty = { title: "", description: "", date: "", assignedTo: [] };

export default function Training() {
  const user = JSON.parse(localStorage.getItem("user"));
  const canManage = user.role === "hr" || user.role === "manager";

  const [programs, setPrograms] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(empty);
  const [msg, setMsg] = useState("");

  const load = async () => {
    const res = await api.get("/training");
    setPrograms(res.data);
    if (canManage) {
      const users = await api.get("/users");
      setEmployees(users.data.filter((u) => u.role === "employee"));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // tick or untick an employee
  const toggleEmployee = (id) => {
    const list = form.assignedTo.includes(id)
      ? form.assignedTo.filter((x) => x !== id)
      : [...form.assignedTo, id];
    setForm({ ...form, assignedTo: list });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await api.post("/training", form);
      setMsg("Training program created");
      setForm(empty);
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this training program?")) return;
    await api.delete(`/training/${id}`);
    load();
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h4>Training and Development</h4>
        {msg && <div className="alert alert-info py-2">{msg}</div>}

        {canManage && (
          <form onSubmit={handleCreate} className="card p-3 mb-4">
            <h6>Create Training Program</h6>
            <div className="row g-2">
              <div className="col-md-6">
                <input className="form-control" name="title" placeholder="Title"
                  value={form.title} onChange={handleChange} required />
              </div>
              <div className="col-md-6">
                <input type="date" className="form-control" name="date"
                  value={form.date} onChange={handleChange} required />
              </div>
              <div className="col-12">
                <textarea className="form-control" name="description" rows="2" placeholder="Description"
                  value={form.description} onChange={handleChange} />
              </div>
              <div className="col-12">
                <label className="form-label mb-1">Assign to employees:</label>
                <div>
                  {employees.length === 0 && <span className="text-muted">No employees found</span>}
                  {employees.map((u) => (
                    <div className="form-check form-check-inline" key={u._id}>
                      <input className="form-check-input" type="checkbox" id={u._id}
                        checked={form.assignedTo.includes(u._id)}
                        onChange={() => toggleEmployee(u._id)} />
                      <label className="form-check-label" htmlFor={u._id}>{u.name}</label>
                    </div>
                  ))}
                </div>
              </div>
              <div className="col-12">
                <button className="btn btn-primary">Create</button>
              </div>
            </div>
          </form>
        )}

        <h6>{canManage ? "All Training Programs" : "My Training Programs"}</h6>
        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>Title</th><th>Description</th><th>Date</th><th>Assigned To</th>
              {canManage && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {programs.length === 0 && (
              <tr><td colSpan="5" className="text-center text-muted">No training programs yet</td></tr>
            )}
            {programs.map((p) => (
              <tr key={p._id}>
                <td>{p.title}</td>
                <td>{p.description}</td>
                <td>{p.date ? new Date(p.date).toLocaleDateString("en-GB") : ""}</td>
                <td>{p.assignedTo?.map((a) => a.name).join(", ")}</td>
                {canManage && (
                  <td>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}