import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';
import Navbar from '../components/Navbar';

function Teachers() {
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    gender: 'male',
    email: '',
    phone: '',
    qualification: 'bachelors',
    qualification_details: '',
    years_of_experience: '',
    specialization: '',
    hired_date: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchTeachers = async () => {
    setLoading(true);
    try {
      const res = await api.get('teachers/');
      setTeachers(res.data);
    } catch (err) {
      console.error('Error fetching teachers:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  const resetForm = () => {
    setForm({
      first_name: '',
      last_name: '',
      gender: 'male',
      email: '',
      phone: '',
      qualification: 'bachelors',
      qualification_details: '',
      years_of_experience: '',
      specialization: '',
      hired_date: '',
    });
    setEditingId(null);
    setErrors({});
  };

  const addTeacher = async () => {
    try {
      await api.post('teachers/', form);
      resetForm();
      fetchTeachers();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to add teacher.');
      }
    }
  };

  const updateTeacher = async () => {
    try {
      await api.put(`teachers/${editingId}/`, form);
      resetForm();
      fetchTeachers();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to update teacher.');
      }
    }
  };

  const deleteTeacher = async (id) => {
    if (window.confirm('Delete this teacher?')) {
      await api.delete(`teachers/${id}/`);
      fetchTeachers();
    }
  };

  const startEdit = (teacher) => {
    setEditingId(teacher.id);
    setForm({
      first_name: teacher.first_name,
      last_name: teacher.last_name,
      gender: teacher.gender,
      email: teacher.email,
      phone: teacher.phone,
      qualification: teacher.qualification,
      qualification_details: teacher.qualification_details || '',
      years_of_experience: teacher.years_of_experience || '',
      specialization: teacher.specialization || '',
      hired_date: teacher.hired_date,
    });
    setErrors({});
  };

  const getQualificationLabel = (value) => {
    const map = {
      'certificate': 'Certificate',
      'diploma': 'Diploma',
      'bachelors': "Bachelor's Degree",
      'masters': "Master's Degree",
      'phd': 'PhD/Doctorate',
      'other': 'Other',
    };
    return map[value] || value;
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Teachers Management</h1>

        {/* Form */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', 
          gap: '10px', 
          marginBottom: '20px',
          padding: '15px',
          background: '#f8f9fa',
          borderRadius: '8px',
          border: '1px solid #e9ecef'
        }}>
          <input
            placeholder="First Name"
            value={form.first_name}
            onChange={(e) => setForm({ ...form, first_name: e.target.value })}
            style={{ padding: '8px' }}
          />
          <input
            placeholder="Last Name"
            value={form.last_name}
            onChange={(e) => setForm({ ...form, last_name: e.target.value })}
            style={{ padding: '8px' }}
          />
          <select
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
            style={{ padding: '8px' }}
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <input
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            style={{ padding: '8px' }}
          />
          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            style={{ padding: '8px' }}
          />
          <select
            value={form.qualification}
            onChange={(e) => setForm({ ...form, qualification: e.target.value })}
            style={{ padding: '8px' }}
          >
            <option value="certificate">Certificate</option>
            <option value="diploma">Diploma</option>
            <option value="bachelors">Bachelor's Degree</option>
            <option value="masters">Master's Degree</option>
            <option value="phd">PhD/Doctorate</option>
            <option value="other">Other</option>
          </select>
          <input
            placeholder="Qualification Details (e.g., B.Ed Mathematics)"
            value={form.qualification_details}
            onChange={(e) => setForm({ ...form, qualification_details: e.target.value })}
            style={{ padding: '8px' }}
          />
          <input
            placeholder="Years of Experience"
            type="number"
            min="0"
            value={form.years_of_experience}
            onChange={(e) => setForm({ ...form, years_of_experience: e.target.value })}
            style={{ padding: '8px' }}
          />
          <input
            placeholder="Specialization"
            value={form.specialization}
            onChange={(e) => setForm({ ...form, specialization: e.target.value })}
            style={{ padding: '8px' }}
          />
          <input
            type="date"
            value={form.hired_date}
            onChange={(e) => setForm({ ...form, hired_date: e.target.value })}
            style={{ padding: '8px' }}
          />

          {editingId ? (
            <>
              <button onClick={updateTeacher} style={{ padding: '8px 16px', background: '#2980b9', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Update Teacher
              </button>
              <button onClick={resetForm} style={{ padding: '8px 16px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addTeacher} style={{ padding: '8px 16px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Add Teacher
            </button>
          )}
        </div>

        {/* Errors */}
        {errors && Object.keys(errors).length > 0 && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            <ul>
              {Object.entries(errors).map(([key, value]) => (
                <li key={key}>{key}: {Array.isArray(value) ? value.join(', ') : value}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Loading */}
        {loading && <p>Loading teachers...</p>}

        {/* Table */}
        {!loading && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>#</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Full Name</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Email</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Phone</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Qualification</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Experience</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Specialization</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {teachers.length === 0 ? (
                <tr>
                  <td colSpan="8" style={{ padding: '20px', textAlign: 'center' }}>No teachers found.</td>
                </tr>
              ) : (
                teachers.map((teacher, index) => (
                  <tr key={teacher.id}>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{index + 1}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      <Link to={`/teachers/${teacher.id}`} style={{ color: '#2980b9', textDecoration: 'none' }}>
                        {teacher.full_name || `${teacher.first_name} ${teacher.last_name}`}
                      </Link>
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{teacher.email}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{teacher.phone}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {getQualificationLabel(teacher.qualification)}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {teacher.years_of_experience || 0} yrs
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {teacher.specialization || '-'}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      <button
                        onClick={() => startEdit(teacher)}
                        style={{ padding: '4px 10px', background: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteTeacher(teacher.id)}
                        style={{ padding: '4px 10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default Teachers;