import { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

function Attendance() {
  const [attendance, setAttendance] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    student: '',
    date: new Date().toISOString().split('T')[0],
    status: 'Present',
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  // Get user role
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const role = user?.role || 'student';
  const isStudent = role === 'student';

  const fetchData = async () => {
    setLoading(true);
    try {
      const [attRes, stuRes] = await Promise.all([
        api.get('attendance/'),
        api.get('students/'),
      ]);
      setAttendance(attRes.data);
      setStudents(stuRes.data);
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
    setForm({
      student: '',
      date: new Date().toISOString().split('T')[0],
      status: 'Present',
    });
    setEditingId(null);
    setErrors({});
  };

  const addAttendance = async () => {
    if (isStudent) return;
    try {
      await api.post('attendance/', form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to add attendance record.');
      }
    }
  };

  const updateAttendance = async () => {
    if (isStudent) return;
    try {
      await api.put(`attendance/${editingId}/`, form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to update attendance record.');
      }
    }
  };

  const deleteAttendance = async (id) => {
    if (isStudent) return;
    if (window.confirm('Delete this attendance record?')) {
      await api.delete(`attendance/${id}/`);
      fetchData();
    }
  };

  const startEdit = (record) => {
    if (isStudent) return;
    setEditingId(record.id);
    setForm({
      student: record.student,
      date: record.date,
      status: record.status,
    });
    setErrors({});
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>{isStudent ? 'My Attendance' : 'Attendance Management'}</h1>

        {/* Form – hidden for students */}
        {!isStudent && (
          <div className="attendance-form" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <select
              value={form.student}
              onChange={(e) => setForm({ ...form, student: e.target.value })}
              style={{ padding: '8px', minWidth: '180px' }}
            >
              <option value="">-- Select Student --</option>
              {students.map((student) => (
                <option key={student.id} value={student.id}>
                  {student.first_name} {student.last_name} ({student.admission_number})
                </option>
              ))}
            </select>

            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              style={{ padding: '8px' }}
            />

            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              style={{ padding: '8px' }}
            >
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
            </select>

            {editingId ? (
              <>
                <button onClick={updateAttendance} style={{ padding: '8px 16px', cursor: 'pointer', background: '#2980b9', color: 'white', border: 'none', borderRadius: '4px' }}>
                  Update
                </button>
                <button onClick={resetForm} style={{ padding: '8px 16px', cursor: 'pointer', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px' }}>
                  Cancel
                </button>
              </>
            ) : (
              <button onClick={addAttendance} style={{ padding: '8px 16px', cursor: 'pointer', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px' }}>
                Add Attendance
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

        {loading && <p>Loading attendance records...</p>}

        {!loading && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Student</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Status</th>
                {!isStudent && <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Actions</th>}
              </tr>
            </thead>
            <tbody>
              {attendance.length === 0 ? (
                <tr>
                  <td colSpan={isStudent ? 3 : 4} style={{ padding: '20px', textAlign: 'center' }}>No attendance records found.</td>
                </tr>
              ) : (
                attendance.map((record) => (
                  <tr key={record.id}>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {record.student_name || `Student #${record.student}`}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{record.date}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      <span style={{
                        color: record.status === 'Present' ? 'green' : 'red',
                        fontWeight: 'bold'
                      }}>
                        {record.status}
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
                          onClick={() => deleteAttendance(record.id)}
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

export default Attendance;