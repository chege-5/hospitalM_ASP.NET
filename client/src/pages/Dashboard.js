import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const cards = [
    { path: '/patients', title: 'Patients', text: 'Manage patient records' },
    { path: '/scheduler', title: 'Scheduler', text: 'Book and manage appointments' },
    { path: '/reports', title: 'Reports', text: 'View analytics (coming soon)' },
    { path: '/settings', title: 'Settings', text: 'Configure system (coming soon)' }
  ];
  return (
    <div>
      <h2 style={{ marginBottom:24 }}>Dashboard</h2>
      <div style={{ display:'grid', gap:20, gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))' }}>
        {cards.map(c => (
          <motion.div whileHover={{ scale:1.04 }} key={c.path} className="card">
            <h3>{c.title}</h3>
            <p style={{ minHeight:40 }}>{c.text}</p>
            <Link className="button-primary" to={c.path}>Go</Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
