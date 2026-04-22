import React from 'react';

const FIELDS = [
  { key: 'riser', label: 'Riser Height', unit: 'ft', placeholder: '2', hint: 'Stage riser elevation' },
  { key: 'led',   label: 'LED Screen',   unit: 'ft', placeholder: '10', hint: 'LED panel height' },
  { key: 'desired', label: 'Desired Width', unit: 'ft', placeholder: '15', hint: 'Total stage width' },
];

export default function SizeSelector({ value, onChange, onNext, onBack }) {
  const handle = (field, val) => onChange({ ...value, [field]: val });

  return (
    <div className="card">
      <h2>Size Configuration</h2>
      <p className="step-label">Set the dimensions for your event setup</p>

      <p className="section-title">Dimensions (in feet)</p>
      <div className="size-row">
        {FIELDS.map(({ key, label, placeholder, hint }) => (
          <div key={key} className="input-group">
            <label>{label}</label>
            <input
              type="number" min={1}
              value={value[key]}
              onChange={(e) => handle(key, e.target.value)}
              placeholder={placeholder}
            />
            <span style={{ fontSize: '0.72rem', color: '#555', marginTop: '-0.6rem', display: 'block' }}>{hint}</span>
          </div>
        ))}
      </div>

      {/* Visual preview bar */}
      <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: 12, padding: '1rem', marginBottom: '1rem' }}>
        <p className="section-title" style={{ marginBottom: '0.6rem' }}>Preview</p>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '0.5rem', height: 60 }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 40, background: 'linear-gradient(180deg,#f72585,#7209b7)', borderRadius: 4, height: Math.min(value.riser * 6, 50) }} />
            <span style={{ fontSize: '0.65rem', color: '#888' }}>Riser</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 40, background: 'linear-gradient(180deg,#4cc9f0,#4361ee)', borderRadius: 4, height: Math.min(value.led * 4, 55) }} />
            <span style={{ fontSize: '0.65rem', color: '#888' }}>LED</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div style={{ width: Math.min(value.desired * 4, 80), background: 'linear-gradient(90deg,#b5179e,#560bad)', borderRadius: 4, height: 20 }} />
            <span style={{ fontSize: '0.65rem', color: '#888' }}>Width</span>
          </div>
        </div>
      </div>

      <div className="nav-row">
        <button className="btn btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn btn-primary" onClick={onNext}>Continue →</button>
      </div>
    </div>
  );
}
