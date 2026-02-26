import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container mt-5">

      {/* Profile + Welcome Section */}
      <div className="card shadow-lg border-0 p-4 mb-5">
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <h3 className="fw-bold">Welcome Back, Researcher 👋</h3>
            <p className="text-muted mb-0">
              Here’s your conference activity overview.
            </p>
          </div>
          <div>
            <span className="badge bg-primary p-3 fs-6">
              Participant
            </span>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="row text-center mb-5">
        <div className="col-md-4">
          <div className="card shadow border-0 p-4">
            <h5 className="text-muted">Submitted Papers</h5>
            <h2 className="fw-bold text-primary">2</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 p-4">
            <h5 className="text-muted">Accepted Papers</h5>
            <h2 className="fw-bold text-success">1</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow border-0 p-4">
            <h5 className="text-muted">Upcoming Sessions</h5>
            <h2 className="fw-bold text-warning">3</h2>
          </div>
        </div>
      </div>

      {/* Action Cards */}
      <div className="row g-4">

        <div className="col-md-4">
          <div className="card shadow-lg border-0 h-100 text-center p-4">
            <h4 className="mb-3">📄 Submit Paper</h4>
            <p className="text-muted">
              Upload new research papers and track their review status.
            </p>
            <Link to="/submit" className="btn btn-primary mt-auto">
              Submit Now
            </Link>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-lg border-0 h-100 text-center p-4">
            <h4 className="mb-3">📅 Conference Schedule</h4>
            <p className="text-muted">
              Explore event sessions, speakers, and timing details.
            </p>
            <Link to="/schedule" className="btn btn-success mt-auto">
              View Schedule
            </Link>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-lg border-0 h-100 text-center p-4">
            <h4 className="mb-3">🎟 Registration</h4>
            <p className="text-muted">
              Manage your conference registration and participation.
            </p>
            <button className="btn btn-warning mt-auto">
              Register Now
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Dashboard;