import { Link } from "react-router-dom";

export default function Home() {
  const loggedIn = localStorage.getItem("token");
  const target = loggedIn ? "/dashboard" : "/login";

  const features = [
    { icon: "👥", title: "Employees", text: "Central employee records" },
    { icon: "📝", title: "Leave", text: "Apply and approve online" },
    { icon: "🕒", title: "Attendance", text: "Daily attendance tracking" },
    { icon: "📢", title: "Announcements", text: "Company news for all" },
    { icon: "🎓", title: "Training", text: "Programs for your team" },
  ];

  const roles = [
    { title: "HR", text: "Manage employees, approve leaves, track attendance and post announcements." },
    { title: "Manager", text: "Review leave requests and run training and development programs." },
    { title: "Employee", text: "Apply for leave, mark attendance and stay updated with company news." },
  ];

  return (
    <div>
      <nav className="navbar navbar-expand navbar-dark navbar-custom px-4">
        <span className="navbar-brand fw-bold fs-4">StaffSync</span>
        <div className="navbar-nav me-auto">
          <a className="nav-link" href="#features">Features</a>
          <a className="nav-link" href="#roles">Roles</a>
        </div>
        <Link className="btn btn-primary btn-sm px-3" to={target}>
          {loggedIn ? "Dashboard" : "Login"}
        </Link>
      </nav>

      <div className="hero">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-7">
              <h1 className="display-4">HR Solutions that grow with your business</h1>
              <p className="lead my-4">
                Employee records, leaves, attendance, announcements and training, all in one place.
              </p>
              <Link className="btn btn-primary btn-lg px-4" to={target}>
                {loggedIn ? "Go to Dashboard" : "Get Started"}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="stat-strip">
        <div className="container py-3">
          <div className="row text-center">
            <div className="col-md-4"><h3 className="mb-0">3</h3>User roles</div>
            <div className="col-md-4"><h3 className="mb-0">5</h3>HR modules</div>
            <div className="col-md-4"><h3 className="mb-0">100%</h3>Paperless</div>
          </div>
        </div>
      </div>

      <div className="container my-5" id="features">
        <h3 className="text-center mb-5 section-title">All-in-one HR for your business</h3>
        <div className="row text-center">
          {features.map((f) => (
            <div className="col-md mb-4" key={f.title}>
              <div className="icon-circle">{f.icon}</div>
              <h6 className="mb-1">{f.title}</h6>
              <small className="text-muted">{f.text}</small>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white py-5" id="roles">
        <div className="container">
          <h3 className="text-center mb-5 section-title">Built for every role</h3>
          <div className="row">
            {roles.map((r) => (
              <div className="col-md-4 mb-3" key={r.title}>
                <div className="card feature-card h-100 p-4 text-center">
                  <h5>{r.title}</h5>
                  <p className="text-muted mb-0">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <footer className="site-footer text-center py-3">
        StaffSync - MERN Stack Project
      </footer>
    </div>
  );
}