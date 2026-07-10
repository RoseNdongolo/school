import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const role = user?.role || "student";

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link>

      {role === "admin" && (
        <>
          <Link to="/students">Students</Link>
          <Link to="/teachers">Teachers</Link>
          <Link to="/subjects">Subjects</Link>
          <Link to="/attendance">Attendance</Link>
          <Link to="/results">Results</Link>
          <Link to="/payments">Payments</Link>
          <Link to="/reports">Reports</Link>
        </>
      )}

      {role === "teacher" && (
        <>
          <Link to="/students">Students</Link>
          <Link to="/attendance">Attendance</Link>
          <Link to="/results">Results</Link>
        </>
      )}

      {role === "student" && (
        <>
          {/* No "My Profile" button anymore */}
          <Link to="/attendance">My Attendance</Link>
          <Link to="/results">My Results</Link>
        </>
      )}

      <button onClick={logout}>Logout</button>
    </nav>
  );
}

export default Navbar;