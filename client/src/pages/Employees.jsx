import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

const empty = { name: "", email: "", password: "", role: "employee", department: "", phone: "" };

export default function Employees() {
  const user = JSON.parse(localStorage.getItem("user"));
  const isHR = user.role === "hr";

  const [users, setUsers] = useState([]);
  const [form, setForm] = useState(empty);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");

  const loadUsers = async () => {
    const res = await api.get("/users");
    setUsers(res.data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await api.put(`/users/${editingId}`, form);
        setMsg("Employee updated");
      } else {
        await api.post("/users", form);
        setMsg("Employee added");
      }
      setForm(empty);
      setEditingId(null);
      loadUsers();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const startEdit = (u) => {
    setEditingId(u._id);
    setForm({ ...empty, name: u.name, role: u.role, department: u.department || "", phone: u.phone || "" });
    window.scrollTo(0, 0);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;
    await api.delete(`/users/${id}`);
    setMsg("Employee deleted");
    loadUsers();
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h4>Employees</h4>
        {msg && <div className="alert alert-info py-2">{msg}</div>}

        {isHR && (
          <form onSubmit={handleSubmit} className="card p-3 mb-4">
            <h6>{editingId ? "Edit Employee" : "Add Employee"}</h6>
            <div className="row g-2">
              <div className="col-md-4">
                <input className="form-control" name="name" placeholder="Name"
                  value={form.name} onChange={handleChange} required />
              </div>
              {!editingId && (
                <>
                  <div className="col-md-4">
                    <input className="form-control" type="email" name="email" placeholder="Email"
                      value={form.email} onChange={handleChange} required />
                  </div>
                  <div className="col-md-4">
                    <input className="form-control" type="password" name="password" placeholder="Password"
                      value={form.password} onChange={handleChange} required />
                  </div>
                </>
              )}
              <div className="col-md-3">
                <select className="form-select" name="role" value={form.role} onChange={handleChange}>
                  <option value="employee">Employee</option>
                  <option value="manager">Manager</option>
                  <option value="hr">HR</option>
                </select>
              </div>
              <div className="col-md-3">
                <input className="form-control" name="department" placeholder="Department"
                  value={form.department} onChange={handleChange} />
              </div>
              <div className="col-md-3">
                <input className="form-control" name="phone" placeholder="Phone"
                  value={form.phone} onChange={handleChange} />
              </div>
              <div className="col-md-3">
                <button className="btn btn-primary me-2">{editingId ? "Update" : "Add"}</button>
                {editingId && (
                  <button type="button" className="btn btn-secondary"
                    onClick={() => { setEditingId(null); setForm(empty); }}>Cancel</button>
                )}
              </div>
            </div>
          </form>
        )}

        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>Name</th><th>Email</th><th>Role</th><th>Department</th><th>Phone</th>
              {isHR && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u._id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>{u.department}</td>
                <td>{u.phone}</td>
                {isHR && (
                  <td>
                    <button className="btn btn-sm btn-warning me-2" onClick={() => startEdit(u)}>Edit</button>
                    <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u._id)}>Delete</button>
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