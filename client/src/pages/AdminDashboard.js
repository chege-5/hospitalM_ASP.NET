import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const links = [
    { to: '/patients', label: 'Patients', desc: 'Manage all patients' },
    { to: '/scheduler', label: 'Scheduler', desc: 'Full appointment control' },
    { to: '/dashboard', label: 'General Dashboard', desc: 'Overview cards' }
  ];
  return (
    <div>
      <h2>Admin Dashboard</h2>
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
