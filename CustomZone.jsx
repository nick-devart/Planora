import React from 'react';

export default function CustomZone({ value, onChange }) {
  return (
    <div style={{ marginTop: '1.2rem', padding: '1rem', background: 'rgba(76,201,240,0.05)', borderRadius: 12, border: '1px solid rgba(76,201,240,0.15)' }}>
      <p className="section-title">Custom Zone Name</p>
      <input
        type="text"
        placeholder="e.g. Photo Booth, Gaming Zone, Selfie Corner..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{ marginBottom: 0 }}
      />
    </div>
  );
}
