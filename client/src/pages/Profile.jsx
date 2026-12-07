import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

export default function Profile() {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: "", phone: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    api.get("/users/me").then((res) => {
      setProfile(res.data);
      setForm({ name: res.data.name, phone: res.data.phone || "" });
    });
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    const res = await api.put("/users/me", form);
    setProfile(res.data);
    const user = JSON.parse(localStorage.getItem("user"));
    localStorage.setItem("user", JSON.stringify({ ...user, name: res.data.name }));
    setMsg("Profile updated");
  };

  if (!profile) return <div><Navbar /><div className="container mt-4">Loading...</div></div>;

  return (
    <div>
      <Navbar />
      <div className="container mt-4" style={{ maxWidth: 600 }}>
        <h4>My Profile</h4>
        {msg && <div className="alert alert-success py-2">{msg}</div>}
        <form onSubmit={handleSave} className="card p-4">
          <div className="mb-3">
            <label className="form-label">Name</label>
            <input className="form-control" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input className="form-control" value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input className="form-control" value={profile.email} disabled />
          </div>
          <div className="row mb-3">
            <div className="col">
              <label className="form-label">Role</label>
              <input className="form-control" value={profile.role} disabled />
            </div>
            <div className="col">
              <label className="form-label">Department</label>
              <input className="form-control" value={profile.department || ""} disabled />
            </div>
          </div>
          <div>
            <label className="form-label">Joined</label>
            <input className="form-control mb-3" disabled
              value={new Date(profile.joiningDate).toLocaleDateString("en-GB")} />
          </div>
          <div><button className="btn btn-primary">Save</button></div>
        </form>
      </div>
    </div>
  );
}