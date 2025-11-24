import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function DoctorDashboard() {
  const links = [
    { to: '/scheduler', label: 'My Schedule', desc: 'Review and manage your appointments' },
    { to: '/patients', label: 'Patients', desc: 'View patient details' },
  ];
  return (
    <div>
      <h2>Doctor Dashboard</h2>
      <div style={{ display:'grid', gap:20, gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))' }}>
        {links.map(l => (
          <motion.div whileHover={{ scale:1.05 }} key={l.to} className="card">
            <h3>{l.label}</h3>
            <p>{l.desc}</p>
            <Link className="button-primary" to={l.to}>Open</Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
