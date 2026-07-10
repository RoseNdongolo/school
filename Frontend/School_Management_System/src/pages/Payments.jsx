import { useEffect, useState } from 'react';
import api from '../api';
import Navbar from '../components/Navbar';

function Payments() {
  const [payments, setPayments] = useState([]);
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    student: '',
    amount: '',
    payment_date: new Date().toISOString().split('T')[0],
    reference: '',
  });
  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [payRes, stuRes] = await Promise.all([
        api.get('payments/'),
        api.get('students/'),
      ]);
      setPayments(payRes.data);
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
      amount: '',
      payment_date: new Date().toISOString().split('T')[0],
      reference: '',
    });
    setEditingId(null);
    setErrors({});
  };

  const addPayment = async () => {
    try {
      await api.post('payments/', form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to add payment.');
      }
    }
  };

  const updatePayment = async () => {
    try {
      await api.put(`payments/${editingId}/`, form);
      resetForm();
      fetchData();
    } catch (err) {
      if (err.response?.data) {
        setErrors(err.response.data);
        const msg = Object.values(err.response.data).flat().join(', ');
        alert(`Error: ${msg}`);
      } else {
        alert('Failed to update payment.');
      }
    }
  };

  const deletePayment = async (id) => {
    if (window.confirm('Delete this payment?')) {
      await api.delete(`payments/${id}/`);
      fetchData();
    }
  };

  const startEdit = (record) => {
    setEditingId(record.id);
    setForm({
      student: record.student,
      amount: record.amount,
      payment_date: record.payment_date,
      reference: record.reference,
    });
    setErrors({});
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Payments Management</h1>

        {/* Form */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <select
            value={form.student}
            onChange={(e) => setForm({ ...form, student: e.target.value })}
            style={{ padding: '8px', minWidth: '180px' }}
          >
            <option value="">-- Student --</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.first_name} {s.last_name} ({s.admission_number})
              </option>
            ))}
          </select>

          <input
            placeholder="Amount"
            type="number"
            step="0.01"
            min="0"
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            style={{ padding: '8px', width: '150px' }}
          />

          <input
            type="date"
            value={form.payment_date}
            onChange={(e) => setForm({ ...form, payment_date: e.target.value })}
            style={{ padding: '8px' }}
          />

          <input
            placeholder="Reference"
            value={form.reference}
            onChange={(e) => setForm({ ...form, reference: e.target.value })}
            style={{ padding: '8px', minWidth: '150px' }}
          />

          {editingId ? (
            <>
              <button onClick={updatePayment} style={{ padding: '8px 16px', background: '#2980b9', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Update
              </button>
              <button onClick={resetForm} style={{ padding: '8px 16px', background: '#95a5a6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Cancel
              </button>
            </>
          ) : (
            <button onClick={addPayment} style={{ padding: '8px 16px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
              Add Payment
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

        {loading && <p>Loading payments...</p>}

        {!loading && (
          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
            <thead>
              <tr style={{ background: '#f2f2f2', textAlign: 'left' }}>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Student</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Admission</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Amount</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Date</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Reference</th>
                <th style={{ padding: '10px', borderBottom: '1px solid #ddd' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ padding: '20px', textAlign: 'center' }}>No payments found.</td>
                </tr>
              ) : (
                payments.map((record) => (
                  <tr key={record.id}>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {record.student_name || `Student #${record.student}`}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      {record.student_admission || '-'}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      ${record.amount}
                    </td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{record.payment_date}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>{record.reference}</td>
                    <td style={{ padding: '10px', borderBottom: '1px solid #eee' }}>
                      <button
                        onClick={() => startEdit(record)}
                        style={{ padding: '4px 10px', background: '#f39c12', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '6px' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deletePayment(record.id)}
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

export default Payments;