import { useState, useEffect } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

function Students() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    first_name: '',
    last_name: '',
    gender: 'Male',        // default to a valid choice
    age: '',
    class_name: '',
    admission_number: ''
  });
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState('');

  const fetchStudents = async () => {
    const res = await api.get('students/');
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = async () => {
    try {
      await api.post('students/', form);
      setForm({ first_name: '', last_name: '', gender: 'Male', age: '', class_name: '', admission_number: '' });
      setErrors({});
      fetchStudents();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to add student.');
      }
    }
  };

  const updateStudent = async () => {
    try {
      await api.put(`students/${editingId}/`, form);
      setEditingId(null);
      setForm({ first_name: '', last_name: '', gender: 'Male', age: '', class_name: '', admission_number: '' });
      setErrors({});
      fetchStudents();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        alert(Object.values(err.response.data).flat().join(', '));
      }
    }
  };

  const deleteStudent = async (id) => {
    if (window.confirm('Delete this student?')) {
      await api.delete(`students/${id}/`);
      fetchStudents();
    }
  };

  const searchStudents = async () => {
    const res = await api.get(`students/?search=${search}`);
    setStudents(res.data);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Students</h1>

        <div>
          <input
            placeholder="Search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button onClick={searchStudents}>Search</button>
        </div>

        <div>
          <input
            placeholder="First Name"
            value={form.first_name}
            onChange={(e) => setForm({ ...form, first_name: e.target.value })}
          />
          <input
            placeholder="Last Name"
            value={form.last_name}
            onChange={(e) => setForm({ ...form, last_name: e.target.value })}
          />
          <select
            value={form.gender}
            onChange={(e) => setForm({ ...form, gender: e.target.value })}
          >
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
          <input
            placeholder="Age"
            type="number"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
          <input
            placeholder="Class Name"
            value={form.class_name}
            onChange={(e) => setForm({ ...form, class_name: e.target.value })}
          />
          <input
            placeholder="Admission Number"
            value={form.admission_number}
            onChange={(e) => setForm({ ...form, admission_number: e.target.value })}
          />

          {editingId ? (
            <button onClick={updateStudent}>Update Student</button>
          ) : (
            <button onClick={addStudent}>Add Student</button>
          )}
        </div>

        {errors && Object.keys(errors).length > 0 && (
          <div style={{ color: 'red', margin: '10px 0' }}>
            <ul>
              {Object.entries(errors).map(([key, value]) => (
                <li key={key}>{key}: {Array.isArray(value) ? value.join(', ') : value}</li>
              ))}
            </ul>
          </div>
        )}

        {students.map((student) => (
          <div className="card" key={student.id}>
            <p>{student.first_name} {student.last_name} ({student.admission_number})</p>
            <button onClick={() => { setEditingId(student.id); setForm(student); }}>Edit</button>
            <button onClick={() => deleteStudent(student.id)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default Students;