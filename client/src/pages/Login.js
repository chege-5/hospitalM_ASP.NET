import React, { useState } from 'react';
import api from '../api';

export default function Login({ onSuccess, onToast }) {
  const [email, setEmail] = useState('admin@hospital.local');
  const [password, setPassword] = useState('Admin123!');
  const [loading, setLoading] = useState(false);

  function submit(e) {
    e.preventDefault();
    setLoading(true);
    api.post('/auth/login', { email, password })
      .then(res => {
        onSuccess(res.data.token, res.data.roles || []);
      })
      .catch(err => {
        console.error(err);
        onToast('error', 'Login Failed', err.response?.data?.message || err.message);
      })
      .finally(() => setLoading(false));
  }

  return (
    <div className="card" style={{ maxWidth: 320, margin: '0 auto' }}>
      <h3>Login</h3>
      <form onSubmit={submit} className="form-grid">
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <button className="button-primary" type="submit" disabled={loading}>{loading ? '...' : 'Login'}</button>
      </form>
      <div style={{ marginTop:12 }}>
        <button onClick={() => onToast('info', 'Social Login', 'Social login not implemented yet')} style={{ width:'100%' }}>Continue with Google</button>
      </div>
    </div>
  );
}
