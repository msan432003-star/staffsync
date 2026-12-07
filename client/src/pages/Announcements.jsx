import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import api from "../api";

export default function Announcements() {
  const user = JSON.parse(localStorage.getItem("user"));
  const isHR = user.role === "hr";

  const [list, setList] = useState([]);
  const [form, setForm] = useState({ title: "", message: "" });
  const [msg, setMsg] = useState("");

  const load = async () => {
    const res = await api.get("/announcements");
    setList(res.data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePost = async (e) => {
    e.preventDefault();
    try {
      await api.post("/announcements", form);
      setMsg("Announcement posted");
      setForm({ title: "", message: "" });
      load();
    } catch (err) {
      setMsg(err.response?.data?.message || "Something went wrong");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this announcement?")) return;
    await api.delete(`/announcements/${id}`);
    load();
  };

  return (
    <div>
      <Navbar />
      <div className="container mt-4">
        <h4>Announcements</h4>
        {msg && <div className="alert alert-info py-2">{msg}</div>}

        {isHR && (
          <form onSubmit={handlePost} className="card p-3 mb-4">
            <h6>Post Announcement</h6>
            <input className="form-control mb-2" name="title" placeholder="Title"
              value={form.title} onChange={handleChange} required />
            <textarea className="form-control mb-2" name="message" rows="3" placeholder="Message"
              value={form.message} onChange={handleChange} required />
            <div><button className="btn btn-primary">Post</button></div>
          </form>
        )}

        {list.length === 0 && <p className="text-muted">No announcements yet.</p>}
        {list.map((a) => (
          <div className="card mb-3" key={a._id}>
            <div className="card-body">
              <div className="d-flex justify-content-between">
                <h5 className="card-title">{a.title}</h5>
                {isHR && (
                  <button className="btn btn-sm btn-danger" onClick={() => handleDelete(a._id)}>Delete</button>
                )}
              </div>
              <p className="card-text">{a.message}</p>
              <small className="text-muted">
                Posted by {a.postedBy?.name} on {new Date(a.createdAt).toLocaleDateString("en-GB")}
              </small>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}