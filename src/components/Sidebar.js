import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-4"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h4 className="mb-4">Conference Admin</h4>

      <ul className="nav flex-column">

        <li className="nav-item mb-3">
          <Link className="nav-link text-white" to="/admin">
            📊 Dashboard
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link className="nav-link text-white" to="/submit">
            📄 Manage Papers
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link className="nav-link text-white" to="/schedule">
            📅 Manage Schedule
          </Link>
        </li>

        <li className="nav-item mb-3">
          <Link className="nav-link text-white" to="/">
            🚪 Logout
          </Link>
        </li>

      </ul>
    </div>
  );
}

export default Sidebar;