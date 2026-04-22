import React from 'react';
import StageOptions from './StageOptions';
import CustomZone from './CustomZone';

const INDOOR_ZONES = [
  { id: 'stage',        icon: '🎤', label: 'Stage' },
  { id: 'stalls',       icon: '🏪', label: 'Stalls' },
  { id: 'hall',         icon: '🏟️', label: 'Hall' },
  { id: 'registration', icon: '📋', label: 'Registration' },
  { id: 'foodzone',     icon: '🍽️', label: 'Food Zone' },
  { id: 'lounge_vip',   icon: '👑', label: 'Lounge VIP' },
  { id: 'waiting',      icon: '🪑', label: 'Waiting Area' },
  { id: 'custom',       icon: '➕', label: 'Custom' },
];

const OUTDOOR_ZONES = [
  { id: 'stage',        icon: '🎤', label: 'Stage' },
  { id: 'stalls',       icon: '🏪', label: 'Stalls' },
  { id: 'registration', icon: '📋', label: 'Registration' },
  { id: 'foodzone',     icon: '🍽️', label: 'Food Zone' },
  { id: 'lounge_vip',   icon: '👑', label: 'Lounge VIP' },
  { id: 'parking',      icon: '🚗', label: 'Parking' },
  { id: 'waiting',      icon: '🪑', label: 'Waiting Area' },
  { id: 'custom',       icon: '➕', label: 'Custom' },
];

export default function ZoneSelector({ venueType, zones, stageOption, customZone, onChange, onNext, onBack }) {
  const zoneList = venueType === 'outdoor' ? OUTDOOR_ZONES : INDOOR_ZONES;

  const toggle = (id) => {
    const updated = zones.includes(id) ? zones.filter((z) => z !== id) : [...zones, id];
    onChange({ zones: updated });
  };

  return (
    <div className="card">
      <h2>Select Zones</h2>
      <p className="step-label">
        Pick the zones for your {venueType} event — select all that apply
      </p>

      <p className="section-title">
        {venueType === 'outdoor' ? '🌿 Outdoor' : '🏛️ Indoor'} zones
        {zones.length > 0 && <span style={{ color: '#f72585', marginLeft: '0.5rem' }}>{zones.length} selected</span>}
      </p>

      <div className="options-grid">
        {zoneList.map((z) => (
          <div
            key={z.id}
            className={`option-card ${zones.includes(z.id) ? 'selected' : ''}`}
            onClick={() => toggle(z.id)}
          >
            <div className="icon">{z.icon}</div>
            <div className="label">{z.label}</div>
          </div>
        ))}
      </div>

      {zones.includes('stage') && (
        <StageOptions value={stageOption} onChange={(v) => onChange({ stageOption: v })} />
      )}

      {zones.includes('custom') && (
        <CustomZone value={customZone} onChange={(v) => onChange({ customZone: v })} />
      )}

      <div className="nav-row">
        <button className="btn btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn btn-primary" disabled={zones.length === 0} onClick={onNext}>
          Review →
        </button>
      </div>
    </div>
  );
}
