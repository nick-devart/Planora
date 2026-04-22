import React, { useState } from 'react';
import VenueType from './VenueType';
import SizeSelector from './SizeSelector';
import ZoneSelector from './ZoneSelector';
import Summary from './Summary';
import ImageGenerator from './ImageGenerator';

const STEPS = ['Venue', 'Size', 'Zones', 'Review', 'Preview'];

export default function EventSetup({ user, onLogout }) {
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [config, setConfig] = useState({
    venueType: '',
    size: { riser: 2, led: 10, desired: 15 },
    zones: [],
    stageOption: '',
    customZone: '',
  });

  const update = (patch) => setConfig((c) => ({ ...c, ...patch }));
  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));
  const reset = () => {
    setConfirmed(false);
    setStep(0);
    setConfig({ venueType: '', size: { riser: 2, led: 10, desired: 15 }, zones: [], stageOption: '', customZone: '' });
  };

  if (confirmed) {
    return (
      <div className="page">
        <div className="card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <div className="success-icon">🎉</div>
          <h2 style={{ marginBottom: '0.5rem' }}>Event Confirmed!</h2>
          <p style={{ color: '#888', marginBottom: '2rem', fontSize: '0.9rem' }}>
            Your event setup has been saved. Our team will reach out shortly.
          </p>
          <button className="btn btn-primary" onClick={reset}>
            Plan Another Event
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Top bar */}
      <div className="topbar">
        <div className="brand" style={{ fontSize: '1.2rem' }}>Eventelligence</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: '#666', fontSize: '0.85rem' }}>👤 {user.name}</span>
          <button className="btn btn-secondary" style={{ padding: '0.45rem 1rem', fontSize: '0.8rem' }} onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* Main content */}
      <div className="page" style={{ paddingTop: '5rem' }}>
        <div style={{ width: '100%', maxWidth: 580 }}>

          {/* Step bar */}
          <div className="steps-bar">
            {STEPS.map((name, i) => (
              <div key={i} className={`step-item ${i === step ? 'active' : i < step ? 'done' : ''}`}>
                <div className="step-circle">{i < step ? '✓' : i + 1}</div>
                <div className="step-name">{name}</div>
              </div>
            ))}
          </div>

          {step === 0 && (
            <VenueType value={config.venueType} onChange={(v) => update({ venueType: v })} onNext={next} />
          )}
          {step === 1 && (
            <SizeSelector value={config.size} onChange={(v) => update({ size: v })} onNext={next} onBack={back} />
          )}
          {step === 2 && (
            <ZoneSelector
              venueType={config.venueType}
              zones={config.zones}
              stageOption={config.stageOption}
              customZone={config.customZone}
              onChange={(patch) => update(patch)}
              onNext={next}
              onBack={back}
            />
          )}
          {step === 3 && (
            <Summary config={config} onBack={back} onConfirm={next} />
          )}
          {step === 4 && (
            <ImageGenerator config={config} onBack={back} onConfirm={() => setConfirmed(true)} />
          )}
        </div>
      </div>
    </>
  );
}
