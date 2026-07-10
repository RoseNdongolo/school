#!/bin/bash

cat > src/api.js << 'EOF'
import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/"
});

export default api;
EOF

cat > src/components/Navbar.jsx << 'EOF'
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/students">Students</Link>
      <Link to="/teachers">Teachers</Link>
      <Link to="/subjects">Subjects</Link>
      <Link to="/attendance">Attendance</Link>
      <Link to="/results">Results</Link>
      <Link to="/payments">Payments</Link>
      <Link to="/reports">Reports</Link>
    </nav>
  );
}

export default Navbar;
EOF

cat > src/pages/Dashboard.jsx << 'EOF'
import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <>
      <Navbar />
      <h1>School Dashboard</h1>
    </>
  );
}

export default Dashboard;
EOF

cat > src/pages/Students.jsx << 'EOF'
import Navbar from "../components/Navbar";

function Students() {
  return (
    <>
      <Navbar />
      <h1>Students Page</h1>
    </>
  );
}

export default Students;
EOF

cat > src/pages/Teachers.jsx << 'EOF'
import Navbar from "../components/Navbar";

function Teachers() {
  return (
    <>
      <Navbar />
      <h1>Teachers Page</h1>
    </>
  );
}

export default Teachers;
EOF
