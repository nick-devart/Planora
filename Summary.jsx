import React from 'react';

const ZONE_LABELS = {
  stage: 'Stage', stalls: 'Stalls', hall: 'Hall',
  registration: 'Registration', foodzone: 'Food Zone',
  lounge_vip: 'Lounge VIP', waiting: 'Waiting Area',
  parking: 'Parking',
};

const STAGE_ICONS = { led: '💡', backdrop: '🎨', combo: '✨' };

export default function Summary({ config, onBack, onConfirm }) {
  const { venueType, size, zones, stageOption, customZone } = config;

  return (
    <div className="card">
      <h2>Review Your Event</h2>
      <p className="step-label">Everything look good? Confirm to submit.</p>

      {/* Venue */}
      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: '1rem', marginBottom: '1rem' }}>
        <p className="section-title">Venue & Size</p>
        <div className="summary-item">
          <span className="key">Venue Type</span>
          <span className="val" style={{ textTransform: 'capitalize' }}>
            {venueType === 'indoor' ? '🏛️' : '🌿'} {venueType}
          </span>
        </div>
        <div className="summary-item">
          <span className="key">Riser Height</span>
          <span className="val">{size.riser} ft</span>
        </div>
        <div className="summary-item">
          <span className="key">LED Screen</span>
          <span className="val">{size.led} ft</span>
        </div>
        <div className="summary-item">
          <span className="key">Desired Width</span>
          <span className="val">{size.desired} ft</span>
        </div>
        {stageOption && (
          <div className="summary-item">
            <span className="key">Stage Setup</span>
            <span className="val">
              {STAGE_ICONS[stageOption]} {stageOption.charAt(0).toUpperCase() + stageOption.slice(1)}
            </span>
          </div>
        )}
      </div>

      {/* Zones */}
      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: '1rem' }}>
        <p className="section-title">Selected Zones ({zones.length})</p>
        <div>
          {zones.map((z) => (
            <span key={z} className="tag">
              {z === 'custom' ? (customZone || 'Custom') : ZONE_LABELS[z] || z}
            </span>
          ))}
        </div>
      </div>

      <div className="nav-row">
        <button className="btn btn-secondary" onClick={onBack}>← Edit</button>
        <button className="btn btn-primary" onClick={onConfirm}>
          Generate Preview 🎨
        </button>
      </div>
    </div>
  );
}
