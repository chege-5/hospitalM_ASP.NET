import React, { useEffect, useState, useMemo } from 'react';
import api from '../api';

// Defaults (can be adjusted later)
const WORKING_START = 8; // 08:00
const WORKING_END = 17; // 17:00 (exclusive)
const SLOT_MINUTES = 30;

function generateTimeSlots() {
  const slots = [];
  for (let h = WORKING_START; h < WORKING_END; h++) {
    for (let m = 0; m < 60; m += SLOT_MINUTES) {
      const hh = h.toString().padStart(2, '0');
      const mm = m.toString().padStart(2, '0');
      slots.push(`${hh}:${mm}`);
    }
  }
  return slots;
}

export default function AppointmentScheduler({ onToast }) {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedDate, setSelectedDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState('');
  const [notes, setNotes] = useState('');

  const slots = useMemo(generateTimeSlots, []);

  useEffect(() => { loadDoctors(); loadPatients(); }, []);
  useEffect(() => { if (selectedDoctor && selectedDate) loadAppointments(); }, [selectedDoctor, selectedDate]);

  function loadDoctors() {
    api.get('/doctors')
      .then(r => setDoctors(r.data))
      .catch(e => onToast && onToast('error', 'Doctors Load Failed', e.message));
  }
  function loadPatients() {
    // Using paged for efficiency; first page large enough
    api.get('/patients/paged?page=1&pageSize=100')
      .then(r => setPatients(r.data.items))
      .catch(e => onToast && onToast('error', 'Patients Load Failed', e.message));
  }
  function loadAppointments() {
    setLoading(true);
    api.get(`/appointments/doctor/${selectedDoctor}/date/${selectedDate}`)
      .then(r => setAppointments(r.data))
      .catch(e => onToast && onToast('error', 'Appointments Load Failed', e.message))
      .finally(() => setLoading(false));
  }

  function slotStatus(slot) {
    const appt = appointments.find(a => {
      const dt = new Date(a.scheduledAt);
      const hh = dt.getHours().toString().padStart(2, '0');
      const mm = dt.getMinutes().toString().padStart(2, '0');
      return `${hh}:${mm}` === slot;
    });
    return appt || null;
  }

  function createAppointment(slot) {
    if (!selectedDoctor || !selectedPatient) {
      onToast && onToast('error', 'Missing Data', 'Select doctor and patient first');
      return;
    }
    if (slotStatus(slot)) {
      onToast && onToast('error', 'Occupied', 'Time slot already occupied');
      return;
    }
    setCreating(true);
    const iso = new Date(`${selectedDate}T${slot}:00`).toISOString();
    api.post('/appointments', {
      doctorId: parseInt(selectedDoctor, 10),
      patientId: parseInt(selectedPatient, 10),
      scheduledAt: iso,
      notes: notes || null
    })
      .then(() => { onToast && onToast('success', 'Created', 'Appointment scheduled'); setNotes(''); loadAppointments(); })
      .catch(e => onToast && onToast('error', 'Create Failed', e.response?.data?.message || e.message))
      .finally(() => setCreating(false));
  }

  function cancelAppointment(appt) {
    if (!window.confirm('Cancel appointment?')) return;
    api.delete(`/appointments/${appt.id}`)
      .then(() => { onToast && onToast('success', 'Cancelled', 'Appointment removed'); loadAppointments(); })
      .catch(e => onToast && onToast('error', 'Cancel Failed', e.message));
  }

  return (
    <div>
      <div className="header"><h2>Appointment Scheduler</h2></div>
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <label>Doctor<br />
            <select value={selectedDoctor} onChange={e => setSelectedDoctor(e.target.value)}>
              <option value="">-- Select --</option>
              {doctors.map(d => <option key={d.id} value={d.id}>{d.firstName} {d.lastName} ({d.specialty})</option>)}
            </select>
          </label>
        </div>
        <div>
          <label>Date<br />
            <input type="date" value={selectedDate} onChange={e => setSelectedDate(e.target.value)} />
          </label>
        </div>
        <div>
          <label>Patient<br />
            <select value={selectedPatient} onChange={e => setSelectedPatient(e.target.value)}>
              <option value="">-- Select --</option>
              {patients.map(p => <option key={p.id} value={p.id}>{p.firstName} {p.lastName}</option>)}
            </select>
          </label>
        </div>
        <div style={{ flexGrow: 1 }}>
          <label>Notes<br />
            <input value={notes} onChange={e => setNotes(e.target.value)} placeholder="Optional notes" />
          </label>
        </div>
      </div>

      <div className="card" style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fill,minmax(120px,1fr))' }}>
        {loading && <div>Loading...</div>}
        {!loading && slots.map(slot => {
          const appt = slotStatus(slot);
          return (
            <div key={slot} style={{ border: '1px solid var(--color-primary-light)', padding: 6, borderRadius: 4, background: appt ? '#1e90ff' : '#ffffff', color: appt ? 'white' : 'inherit', position: 'relative' }}>
              <strong>{slot}</strong>
              {appt ? (
                <div style={{ fontSize: 12, marginTop: 4 }}>
                  Patient #{appt.patientId}<br />Doctor #{appt.doctorId}<br />{appt.status}
                  <button onClick={() => cancelAppointment(appt)} style={{ position: 'absolute', top: 4, right: 4 }}>×</button>
                </div>
              ) : (
                <button disabled={creating} onClick={() => createAppointment(slot)} style={{ marginTop: 4 }}>
                  Book
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
