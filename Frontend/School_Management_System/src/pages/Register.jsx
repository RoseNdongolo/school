import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import "./Login.css";
import schoolImage from "../assets/schoolimage.jpg";

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    role: 'student'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const register = async () => {
    setLoading(true);
    setErrors({});
    try {
      await axios.post('http://127.0.0.1:8000/api/register/', form);
      alert('Registration successful! Please login.');
      navigate('/');
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
      } else {
        alert('Registration failed. Check console.');
      }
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
            <p>Join our community of learners and educators</p>
          </div>
        </div>

        {/* Right side – Form */}
        <div className="auth-form">
          <div className="auth-form-inner">
            <div className="auth-header">
              <h2>Create Account</h2>
              <p>Sign up to get started</p>
            </div>

            {errors.username && <div className="auth-error">{errors.username}</div>}
            {errors.email && <div className="auth-error">{errors.email}</div>}
            {errors.password && <div className="auth-error">{errors.password}</div>}
            {errors.role && <div className="auth-error">{errors.role}</div>}

            <div className="auth-input-group">
              <label>Username</label>
              <input
                type="text"
                placeholder="Choose a username"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
              />
            </div>

            <div className="auth-input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div className="auth-input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <div className="auth-input-group">
              <label>Role</label>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>

            <button 
              className="auth-btn" 
              onClick={register}
              disabled={loading}
            >
              {loading ? "Creating account..." : "Sign Up"}
            </button>

            <p className="auth-footer">
              Already have an account? <Link to="/">Log In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;