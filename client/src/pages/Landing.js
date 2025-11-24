import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div>
      <motion.section initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }} style={{ textAlign:'center', marginBottom:48 }}>
        <h1 style={{ fontSize:48, marginBottom:16, background: 'linear-gradient(90deg,#1e90ff,#87cefa)', WebkitBackgroundClip:'text', color:'transparent' }}>Transforming Hospital Operations</h1>
        <p style={{ fontSize:18, maxWidth:720, margin:'0 auto', color:'#002b55' }}>HospitalM is a comprehensive platform enabling staff to manage patients, appointments and clinical workflows securely and efficiently.</p>
        <div style={{ marginTop:32, display:'flex', justifyContent:'center', gap:16 }}>
          <Link to="/signup" className="button-primary">Get Started</Link>
          <Link to="/login" style={{ padding:'6px 12px', border:'2px solid #1e90ff', borderRadius:4 }}>Login</Link>
        </div>
      </motion.section>

      <motion.section initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} transition={{ duration:0.6 }} style={{ display:'grid', gap:24, gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', marginBottom:64 }}>
        {[{
          title:'Patient Management', text:'Maintain accurate patient records and demographics.'
        },{
          title:'Scheduling', text:'Coordinate appointments with real-time availability.'
        },{
          title:'Security', text:'Role-based access with modern authentication.'
        },{
          title:'Analytics', text:'Gain insights from operational dashboards.'
        }].map(card => (
          <motion.div whileHover={{ scale:1.03 }} key={card.title} className="card" style={{ textAlign:'left' }}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>
          </motion.div>
        ))}
      </motion.section>

      <motion.section initial={{ x:-50, opacity:0 }} whileInView={{ x:0, opacity:1 }} viewport={{ once:true }} transition={{ duration:0.7 }} style={{ background:'linear-gradient(90deg,#87cefa,#1e90ff)', padding:'40px 24px', borderRadius:16, color:'white', textAlign:'center', marginBottom:64 }}>
        <h2 style={{ marginBottom:16 }}>Why Choose HospitalM?</h2>
        <p style={{ maxWidth:760, margin:'0 auto' }}>Built with scalable architecture, secure APIs, and an intuitive interface to streamline daily hospital workflow.</p>
      </motion.section>

      <motion.section initial={{ opacity:0, y:30 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.6 }} style={{ textAlign:'center' }}>
        <h2>Ready to optimize your hospital?</h2>
        <Link to="/signup" className="button-primary" style={{ marginTop:16, display:'inline-block' }}>Create Account</Link>
      </motion.section>
    </div>
  );
}
