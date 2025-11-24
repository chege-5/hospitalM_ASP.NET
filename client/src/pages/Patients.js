import React, { useEffect, useState } from 'react';
import api from '../api';

export default function Patients({ onToast }) {
  const [patients, setPatients] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [total, setTotal] = useState(0);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '', address: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchPaged(); }, [page, pageSize, search]);

  function fetchPaged() {
    api.get(`/patients/paged?page=${page}&pageSize=${pageSize}&search=${encodeURIComponent(search)}`)
      .then(res => { setPatients(res.data.items); setTotal(res.data.totalCount); })
      .catch(err => { console.error(err); onToast && onToast('error', 'Load Failed', err.message); });
  }

  function handleChange(e) { const { name, value } = e.target; setForm(prev => ({ ...prev, [name]: value })); }

  function handleSubmit(e) {
    e.preventDefault();
    const payload = { ...form, dateOfBirth: form.dateOfBirth || null };
    if (editingId) {
      api.put(`/patients/${editingId}`, { id: editingId, ...payload })
        .then(() => { resetForm(); fetchPaged(); onToast && onToast('success', 'Updated', 'Patient updated'); })
        .catch(err => { console.error(err); onToast && onToast('error', 'Update Failed', err.message); });
    } else {
      api.post('/patients', payload)
        .then(() => { resetForm(); fetchPaged(); onToast && onToast('success', 'Created', 'Patient created'); })
        .catch(err => { console.error(err); onToast && onToast('error', 'Create Failed', err.message); });
    }
  }

  function resetForm() { setEditingId(null); setForm({ firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '', address: '' }); }
  function handleEdit(p) { setEditingId(p.id); setForm({ firstName: p.firstName || '', lastName: p.lastName || '', email: p.email || '', phone: p.phone || '', dateOfBirth: p.dateOfBirth || '', address: p.address || '' }); }
  function handleDelete(id) { if (!window.confirm('Delete patient?')) return; api.delete(`/patients/${id}`).then(() => { fetchPaged(); onToast && onToast('success', 'Deleted', 'Patient removed'); }).catch(err => { onToast && onToast('error', 'Delete Failed', err.message); }); }

  const totalPages = Math.ceil(total / pageSize) || 1;

  return (
    <div>
      <div className="header"><h2>Patients</h2></div>

      <div className="card">
        <form onSubmit={handleSubmit} className="form-grid">
          <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} required />
          <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} required />
          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
          <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
          <input name="dateOfBirth" placeholder="YYYY-MM-DD" value={form.dateOfBirth} onChange={handleChange} />
          <input name="address" placeholder="Address" value={form.address} onChange={handleChange} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="button-primary" type="submit">{editingId ? 'Update' : 'Create'}</button>
            {editingId && <button type="button" onClick={resetForm}>Cancel</button>}
          </div>
        </form>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <input style={{ width: '200px' }} placeholder="Search name" value={search} onChange={e => { setPage(1); setSearch(e.target.value); }} />
        <select value={pageSize} onChange={e => { setPageSize(parseInt(e.target.value, 10)); setPage(1); }}>
          {[5,10,20].map(ps => <option key={ps} value={ps}>{ps} / page</option>)}
        </select>
      </div>

      {patients.map(p => (
        <div key={p.id} className="card">
          <strong>{p.firstName} {p.lastName}</strong><br />
          {p.email} {p.phone && ` | ${p.phone}`}
          <div style={{ marginTop: 8 }}>
            <button onClick={() => handleEdit(p)}>Edit</button>
            <button onClick={() => handleDelete(p.id)} style={{ marginLeft: 8 }}>Delete</button>
          </div>
        </div>
      ))}

      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <button disabled={page === 1} onClick={() => setPage(p => p - 1)}>Prev</button>
        <span>Page {page} / {totalPages}</span>
        <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)}>Next</button>
      </div>
    </div>
  );
}
