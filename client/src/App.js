import React, { useState, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Patients from './pages/Patients';
import Toast from './components/Toast';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import AppointmentScheduler from './pages/AppointmentScheduler';
import Layout from './components/Layout';

function App() {
  const [toasts, setToasts] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [roles, setRoles] = useState(JSON.parse(localStorage.getItem('roles') || '[]'));
  const pushToast = useCallback((type, title, message) => {
    setToasts(ts => [...ts, { id: Date.now() + Math.random(), type, title, message }]);
    setTimeout(() => setToasts(ts => ts.slice(1)), 5000);
  }, []);

  function handleAuthSuccess(jwt, userRoles) {
    setToken(jwt);
    setRoles(userRoles);
    localStorage.setItem('token', jwt);
    localStorage.setItem('roles', JSON.stringify(userRoles));
    pushToast('success', 'Auth', 'Authenticated');
  }
  function logout() { localStorage.removeItem('token'); localStorage.removeItem('roles'); setToken(null); setRoles([]); pushToast('success', 'Logout', 'Logged out'); }

  const Protected = ({ children }) => token ? children : <Navigate to="/login" replace />;

  return (
    <Router>
      <Layout user={token} onLogout={logout}>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login onSuccess={handleAuthSuccess} onToast={pushToast} />} />
          <Route path="/signup" element={<Signup onSuccess={handleAuthSuccess} onToast={pushToast} />} />
          <Route path="/dashboard" element={<Protected>{roles.includes('Admin') ? <AdminDashboard /> : roles.includes('Doctor') ? <DoctorDashboard /> : <Dashboard />}</Protected>} />
          <Route path="/patients" element={<Protected><Patients onToast={pushToast} /></Protected>} />
          <Route path="/scheduler" element={<Protected><AppointmentScheduler onToast={pushToast} /></Protected>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
      <Toast toasts={toasts} onDismiss={id => setToasts(ts => ts.filter(t => t.id !== id))} />
    </Router>
  );
}

export default App;
