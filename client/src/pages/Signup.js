import React, { useState } from 'react';
import api from '../api';

export default function Signup({ onSuccess, onToast }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  function submit(e) {
    e.preventDefault();
    setLoading(true);
    api.post('/auth/register', { email, password })
      .then(r => { onToast && onToast('success', 'Signup', 'Account created'); onSuccess(r.data.token, r.data.roles || []); })
      .catch(err => onToast && onToast('error', 'Signup Failed', err.response?.data?.message || err.message))
      .finally(() => setLoading(false));
  }

  return (
    <div className="card" style={{ maxWidth: 360, margin:'0 auto' }}>
      <h3>Create Account</h3>
      <form onSubmit={submit} className="form-grid">
        <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" required />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" required />
        <button className="button-primary" type="submit" disabled={loading}>{loading ? '...' : 'Sign Up'}</button>
      </form>
      <div style={{ marginTop:12 }}>
        <button onClick={() => onToast && onToast('info', 'Social Login', 'Social login not implemented yet')} style={{ width:'100%' }}>Continue with Google</button>
      </div>
    </div>
  );
}
