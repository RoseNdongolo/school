import { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [form, setForm] = useState({
    subject_name: '',
    teacher: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [subRes, teaRes] = await Promise.all([
        api.get('subjects/'),
        api.get('teachers/'),
      ]);
      setSubjects(subRes.data);
      setTeachers(teaRes.data);
    } catch (err) {
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setForm({ subject_name: '', teacher: '' });
    setEditingId(null);
    setErrors({});
  };

  const addSubject = async () => {
    try {
      await api.post('subjects/', form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to add subject.');
      }
    }
  };

  const updateSubject = async () => {
    try {
      await api.put(`subjects/${editingId}/`, form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to update subject.');
      }
    }
  };

  const deleteSubject = async (id) => {
    if (window.confirm('Delete this subject?')) {
      await api.delete(`subjects/${id}/`);
      fetchData();
    }
  };

  const startEdit = (record) => {
    setEditingId(record.id);
    setForm({
      subject_name: record.subject_name,
      teacher: record.teacher,
    });
    setErrors({});
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Subjects Management</h1>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <input
            placeholder="Subject Name"
            value={form.subject_name}
            onChange={(e) => setForm({ ...form, subject_name: e.target.value })}
            style={{ padding: '8px', minWidth: '200px' }}
          />

          <select
            value={form.teacher}
            onChange={(e) => setForm({ ...form, teacher: e.target.value })}
            style={{ padding: '8px', minWidth: '180px' }}
          >
            <option value="">-- Teacher --</option>
            {teachers.map((t) => (
              <option key={t.id} value={t.id}>
                {t.full_name || `${t.first_name} ${t.last_name}`}
              </option>
            ))}
          </select>

          {editingId ? (
            <>
              <button onClick={updateSubject} style={{ padding: '8px 16px', background: '#2980b9', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Update
              </button>
              <button onClick={resetForm} style={{ padding: '8px 16px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addSubject} style={{ padding: '8px 16px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Add Subject
            </button>
          )}
        </div>

        {errors && Object.keys(errors).length > 0 && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            <ul>
              {Object.entries(errors).map(([key, value]) => (
                <li key={key}>{key}: {Array.isArray(value) ? value.join(', ') : value}</li>
              ))}
            </ul>
          </div>
        )}

        {loading && <p>Loading subjects...</p>}

        {!loading && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>#</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Subject Name</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Teacher</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {subjects.length === 0 ? (
                <tr>
                  <td colSpan="4" style={{ padding: '20px', textAlign: 'center' }}>No subjects found.</td>
                </tr>
              ) : (
                subjects.map((record, index) => (
                  <tr key={record.id}>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{index + 1}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{record.subject_name}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {record.teacher_name || `Teacher #${record.teacher}`}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      <button
                        onClick={() => startEdit(record)}
                        style={{ padding: '4px 10px', background: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteSubject(record.id)}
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

export default Subjects;