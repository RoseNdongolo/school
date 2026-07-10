import { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

function Results() {
  const [results, setResults] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [form, setForm] = useState({
    student: '',
    subject: '',
    marks: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = user?.role || 'student';
  const isStudent = role === 'student';

  const fetchData = async () => {
    setLoading(true);
    try {
      const [resResults, resStudents, resSubjects] = await Promise.all([
        api.get('results/'),
        api.get('students/'),
        api.get('subjects/'),
      ]);
      setResults(resResults.data);
      setStudents(resStudents.data);
      setSubjects(resSubjects.data);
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
    setForm({ student: '', subject: '', marks: '' });
    setEditingId(null);
    setErrors({});
  };

  const addResult = async () => {
    if (isStudent) return;
    try {
      await api.post('results/', form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to add result.');
      }
    }
  };

  const updateResult = async () => {
    if (isStudent) return;
    try {
      await api.put(`results/${editingId}/`, form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to update result.');
      }
    }
  };

  const deleteResult = async (id) => {
    if (isStudent) return;
    if (window.confirm('Delete this result?')) {
      await api.delete(`results/${id}/`);
      fetchData();
    }
  };

  const startEdit = (record) => {
    if (isStudent) return;
    setEditingId(record.id);
    setForm({
      student: record.student,
      subject: record.subject,
      marks: record.marks,
    });
    setErrors({});
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>{isStudent ? 'My Results' : 'Results Management'}</h1>

        {!isStudent && (
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <select
              value={form.student}
              onChange={(e) => setForm({ ...form, student: e.target.value })}
              style={{ padding: '8px', minWidth: '150px' }}
            >
              <option value="">-- Student --</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.first_name} {s.last_name}
                </option>
              ))}
            </select>

            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              style={{ padding: '8px', minWidth: '150px' }}
            >
              <option value="">-- Subject --</option>
              {subjects.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.subject_name}
                </option>
              ))}
            </select>

            <input
              placeholder="Marks (0-100)"
              type="number"
              min="0"
              max="100"
              value={form.marks}
              onChange={(e) => setForm({ ...form, marks: e.target.value })}
              style={{ padding: '8px', width: '120px' }}
            />

            {editingId ? (
              <>
                <button onClick={updateResult} style={{ padding: '8px 16px', background: '#2980b9', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Update
                </button>
                <button onClick={resetForm} style={{ padding: '8px 16px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={addResult} style={{ padding: '8px 16px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Add Result
              </button>
            )}
          </div>
        )}

        {errors && Object.keys(errors).length > 0 && (
          <div style={{ color: 'red', marginBottom: '10px' }}>
            <ul>
              {Object.entries(errors).map(([key, value]) => (
                <li key={key}>{key}: {Array.isArray(value) ? value.join(', ') : value}</li>
              ))}
            </ul>
          </div>
        )}

        {loading && <p>Loading results...</p>}

        {!loading && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Student</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Subject</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Marks</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Grade</th>
                {!isStudent && <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {results.length === 0 ? (
                <tr>
                  <td colSpan={isStudent ? 4 : 5} style={{ padding: '20px', textAlign: 'center' }}>No results found.</td>
                </tr>
              ) : (
                results.map((record) => (
                  <tr key={record.id}>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {record.student_name || `Student #${record.student}`}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {record.subject_name || `Subject #${record.subject}`}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{record.marks}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      <span style={{
                        fontWeight: 'bold',
                        color: record.grade === 'A' ? '#27ae60' :
                               record.grade === 'B' ? '#2980b9' :
                               record.grade === 'C' ? '#f39c12' : '#e74c3c'
                      }}>
                        {record.grade}
                      </span>
                    </td>
                    {!isStudent && (
                      <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                        <button
                          onClick={() => startEdit(record)}
                          style={{ padding: '4px 10px', background: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => deleteResult(record.id)}
                          style={{ padding: '4px 10px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                        >
                          Delete
                        </button>
                      </td>
                    )}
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

export default Results;