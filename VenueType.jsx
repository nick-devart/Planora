import React from 'react';

const OPTIONS = [
  { id: 'indoor', icon: '🏛️', label: 'Indoor', desc: 'Halls, auditoriums & enclosed spaces' },
  { id: 'outdoor', icon: '🌿', label: 'Outdoor', desc: 'Open grounds, gardens & lawns' },
];

export default function VenueType({ value, onChange, onNext }) {
  return (
    <div className="card">
      <h2>Event Setup</h2>
      <p className="step-label">Let's start with your venue type</p>

      <p className="section-title">Choose venue</p>
      <div className="venue-grid">
        {OPTIONS.map((o) => (
          <div
            key={o.id}
            className={`venue-card ${value === o.id ? 'selected' : ''}`}
            onClick={() => onChange(o.id)}
          >
            <div className="v-icon">{o.icon}</div>
            <div className="v-label">{o.label}</div>
            <div className="v-desc">{o.desc}</div>
          </div>
        ))}
      </div>

      <button className="btn btn-primary" disabled={!value} onClick={onNext}>
        Continue →
      </button>
    </div>
  );
}
