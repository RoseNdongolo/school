import { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

function MyAttendance() {
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const profileRes = await api.get('student-me/');    // <-- changed
        const studentId = profileRes.data.id;
        const attRes = await api.get(`attendance/?student=${studentId}`);
        setAttendance(attRes.data);
      } catch (err) {
        console.error('Error fetching attendance:', err);
        alert('Could not load attendance.');
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container"><p>Loading attendance...</p></div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>My Attendance</h1>
        {attendance.length === 0 ? (
          <p>No attendance records found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
            <thead>
              <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {attendance.map((record) => (
                <tr key={record.id}>
                  <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{record.date}</td>
                  <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                    <span style={{
                      color: record.status === 'Present' ? 'green' : 'red',
                      fontWeight: 'bold'
                    }}>
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}

export default MyAttendance;