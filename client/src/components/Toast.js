import React from 'react';

export default function Toast({ toasts, onDismiss }) {
  return (
    <div style={{ position: 'fixed', top: 16, right: 16, zIndex: 9999 }}>
      {toasts.map(t => (
        <div key={t.id} style={{ marginBottom: 8, padding: '10px 14px', minWidth: 240, borderRadius: 4, background: t.type === 'error' ? '#ff4d4f' : '#1e90ff', color: 'white', boxShadow: '0 2px 6px rgba(0,0,0,0.2)' }}>
          <div style={{ fontWeight: 'bold' }}>{t.title}</div>
          <div style={{ fontSize: 12 }}>{t.message}</div>
          <button onClick={() => onDismiss(t.id)} style={{ background: 'transparent', color: 'white', border: 'none', cursor: 'pointer', position: 'absolute', top: 4, right: 8 }}>×</button>
        </div>
      ))}
    </div>
  );
}
