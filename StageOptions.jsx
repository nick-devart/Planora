import React from 'react';

const STAGE_OPTS = [
  { id: 'led',      icon: '💡', label: 'LED',      desc: 'Full LED display' },
  { id: 'backdrop', icon: '🎨', label: 'Backdrop',  desc: 'Printed backdrop' },
  { id: 'combo',    icon: '✨', label: 'Combo',     desc: 'LED + Backdrop' },
];

export default function StageOptions({ value, onChange }) {
  return (
    <div style={{ marginTop: '1.2rem', padding: '1rem', background: 'rgba(247,37,133,0.05)', borderRadius: 12, border: '1px solid rgba(247,37,133,0.15)' }}>
      <p className="section-title">Stage Setup Type</p>
      <div className="options-grid">
        {STAGE_OPTS.map((o) => (
          <div
            key={o.id}
            className={`option-card ${value === o.id ? 'selected' : ''}`}
            onClick={() => onChange(o.id)}
          >
            <div className="icon">{o.icon}</div>
            <div className="label">{o.label}</div>
            <div style={{ fontSize: '0.68rem', color: '#666', marginTop: '0.3rem', position: 'relative', zIndex: 1 }}>{o.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
