import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";
import schoolImage from "../assets/schoolimage.jpg";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const login = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.post("http://127.0.0.1:8000/api/token/", form);
      
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      
      const userRes = await axios.get("http://127.0.0.1:8000/api/user/", {
        headers: { Authorization: `Bearer ${res.data.access}` }
      });
      
      localStorage.setItem("user", JSON.stringify(userRes.data));
      
      navigate("/dashboard");
    } catch (err) {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left side – Image */}
        <div className="auth-image">
          <img src={schoolImage} alt="School" />
          <div className="auth-image-overlay">
            <h1>School Management System</h1>
            <p>Efficiently managing students, teachers, and academic records</p>
          </div>
        </div>

        {/* Right side – Form */}
        <div className="auth-form">
          <div className="auth-form-inner">
            <div className="auth-header">
              <h2>Welcome Back</h2>
              <p>Log in to your account</p>
            </div>

            {error && <div className="auth-error">{error}</div>}

            <div className="auth-input-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter your username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && login()}
              />
            </div>

            <div className="auth-input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                onKeyDown={(e) => e.key === "Enter" && login()}
              />
            </div>

            <div className="auth-options">
              <label className="auth-remember">
                <input type="checkbox" /> Remember me
              </label>
              <Link to="/forgot-password" className="auth-forgot">Forgot Password?</Link>
            </div>

            <button 
              className="auth-btn" 
              onClick={login}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Log In"}
            </button>

            <p className="auth-footer">
              Don't have an account? <Link to="/register">Sign Up</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;