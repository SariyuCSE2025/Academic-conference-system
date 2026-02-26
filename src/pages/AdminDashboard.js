import Sidebar from "../components/Sidebar";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "admin") {
      navigate("/login");
    }

  }, [navigate]);
  return (
    <div className="d-flex">

      <Sidebar />

      <div className="container-fluid p-5">
        <h2 className="mb-4">Admin Control Panel</h2>

        {/* Stats Section */}
        <div className="row mb-5">

          <div className="col-md-4">
            <div className="card shadow border-0 p-4 text-center">
              <h5>Total Submissions</h5>
              <h2 className="text-primary fw-bold">25</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4 text-center">
              <h5>Pending Reviews</h5>
              <h2 className="text-warning fw-bold">10</h2>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow border-0 p-4 text-center">
              <h5>Registered Participants</h5>
              <h2 className="text-success fw-bold">120</h2>
            </div>
          </div>

        </div>

        {/* Management Section */}
        <div className="card shadow border-0 p-4">
          <h4 className="mb-3">Recent Paper Submissions</h4>

          <table className="table table-striped">
            <thead>
              <tr>
                <th>Paper Title</th>
                <th>Author</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>AI in Healthcare</td>
                <td>Sariyu</td>
                <td><span className="badge bg-warning">Pending</span></td>
              </tr>
              <tr>
                <td>Blockchain Security</td>
                <td>Rahul</td>
                <td><span className="badge bg-success">Accepted</span></td>
              </tr>
              <tr>
                <td>Quantum Computing</td>
                <td>Anjali</td>
                <td><span className="badge bg-danger">Rejected</span></td>
              </tr>
            </tbody>
          </table>

        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;