import React from 'react';
import { Link } from 'react-router-dom';

export default function Layout({ children, user, onLogout }) {
  return (
    <div>
      <header style={{ background: 'linear-gradient(90deg,#87cefa,#1e90ff)', padding: '14px 24px', color: 'white', display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <div style={{ fontSize: 22, fontWeight: 'bold' }}>HospitalM</div>
        <nav style={{ display: 'flex', gap: 16 }}>
          <Link style={{ color: 'white' }} to="/">Home</Link>
          {user && <>
            <Link style={{ color: 'white' }} to="/dashboard">Dashboard</Link>
            <Link style={{ color: 'white' }} to="/patients">Patients</Link>
            <Link style={{ color: 'white' }} to="/scheduler">Scheduler</Link>
          </>}
          {!user && <Link style={{ color: 'white' }} to="/login">Login</Link>}
          {!user && <Link style={{ color: 'white' }} to="/signup">Sign Up</Link>}
        </nav>
        {user && <button onClick={onLogout} style={{ background:'rgba(255,255,255,0.2)', color:'white', border:'none', padding:'6px 12px', borderRadius:4 }}>Logout</button>}
      </header>
      <main style={{ minHeight: '70vh', padding: '24px', animation: 'fadeIn .4s ease' }}>
        {children}
      </main>
      <footer style={{ background:'#002b55', color:'white', padding:'24px', display:'flex', justifyContent:'space-between', flexWrap:'wrap' }}>
        <div>
          <h4>HospitalM</h4>
          <p>Efficient, secure and modern hospital management.</p>
        </div>
        <div>
          <h4>Links</h4>
          <ul style={{ listStyle:'none', padding:0 }}>
            <li><Link style={{ color:'white' }} to="/">Home</Link></li>
            <li><Link style={{ color:'white' }} to="/patients">Patients</Link></li>
            <li><Link style={{ color:'white' }} to="/scheduler">Scheduler</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <p>Email: support@hospitalm.local<br/>Phone: +123-456-7890</p>
        </div>
      </footer>
    </div>
  );
}
