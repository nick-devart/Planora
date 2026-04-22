import React, { useState } from 'react';

function buildPrompt(config) {
  const { venueType, size, zones, stageOption, customZone } = config;

  const zoneLabels = {
    stage: 'a main stage', stalls: 'vendor stalls', hall: 'a grand hall',
    registration: 'a registration desk', foodzone: 'a food zone',
    lounge_vip: 'a VIP lounge', waiting: 'a waiting area',
    parking: 'a parking area', custom: customZone || 'a custom zone',
  };

  const stageDesc = stageOption === 'led' ? 'with a large LED screen'
    : stageOption === 'backdrop' ? 'with a printed backdrop'
    : stageOption === 'combo' ? 'with an LED screen and backdrop combo'
    : '';

  const zoneList = zones.map((z) => zoneLabels[z] || z).join(', ');

  return `A professional event venue layout, ${venueType} setting, featuring ${zoneList}. ` +
    `The main stage is ${size.desired} feet wide with a ${size.riser} feet riser and a ${size.led} feet LED panel ${stageDesc}. ` +
    `Colorful, vibrant event decor, dramatic lighting, photorealistic, wide-angle architectural render, ultra detailed.`;
}

export default function ImageGenerator({ config, onBack, onConfirm }) {
  const [apiKey, setApiKey] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showKey, setShowKey] = useState(false);

  const generate = async () => {
    if (!apiKey.trim()) { setError('Please enter your OpenAI API key.'); return; }
    setError('');
    setLoading(true);
    setImageUrl('');

    try {
      const prompt = buildPrompt(config);
      const res = await fetch('https://api.openai.com/v1/images/generations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: 'dall-e-3',
          prompt,
          n: 1,
          size: '1792x1024',
          quality: 'standard',
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.error?.message || 'API error. Check your key and try again.');
        return;
      }

      setImageUrl(data.data[0].url);
    } catch (e) {
      setError('Network error. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  const download = () => {
    const a = document.createElement('a');
    a.href = imageUrl;
    a.download = 'event-preview.png';
    a.target = '_blank';
    a.click();
  };

  return (
    <div className="card">
      <h2>AI Event Preview</h2>
      <p className="step-label">Generate a visual of your event using DALL·E 3</p>

      {/* API Key input */}
      <div style={{ background: 'rgba(255,255,255,0.03)', borderRadius: 12, padding: '1rem', marginBottom: '1.2rem', border: '1px solid rgba(255,255,255,0.07)' }}>
        <p className="section-title">OpenAI API Key</p>
        <div style={{ position: 'relative' }}>
          <input
            type={showKey ? 'text' : 'password'}
            placeholder="sk-..."
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            style={{ marginBottom: 0, paddingRight: '3rem', fontFamily: 'monospace', fontSize: '0.85rem' }}
          />
          <button
            onClick={() => setShowKey((v) => !v)}
            style={{ position: 'absolute', right: '0.8rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#888', fontSize: '1rem' }}
          >
            {showKey ? '🙈' : '👁️'}
          </button>
        </div>
        <p style={{ fontSize: '0.72rem', color: '#555', marginTop: '0.5rem' }}>
          Your key is never stored or sent anywhere except directly to OpenAI.
        </p>
      </div>

      {/* Prompt preview */}
      <div style={{ background: 'rgba(76,201,240,0.05)', borderRadius: 12, padding: '0.9rem', marginBottom: '1.2rem', border: '1px solid rgba(76,201,240,0.1)' }}>
        <p className="section-title">Generated Prompt</p>
        <p style={{ fontSize: '0.78rem', color: '#888', lineHeight: 1.6 }}>{buildPrompt(config)}</p>
      </div>

      {/* Error */}
      {error && (
        <div style={{ background: 'rgba(247,37,133,0.08)', border: '1px solid rgba(247,37,133,0.25)', borderRadius: 10, padding: '0.75rem 1rem', marginBottom: '1rem', fontSize: '0.83rem', color: '#f72585' }}>
          ⚠ {error}
        </div>
      )}

      {/* Generate button */}
      <button className="btn btn-primary" onClick={generate} disabled={loading} style={{ marginBottom: '1.2rem' }}>
        {loading ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span className="spinner" /> Generating image...
          </span>
        ) : '🎨 Generate Event Image'}
      </button>

      {/* Generated image */}
      {imageUrl && (
        <div style={{ marginBottom: '1.2rem' }}>
          <p className="section-title">Your Event Preview</p>
          <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)', position: 'relative' }}>
            <img
              src={imageUrl}
              alt="AI generated event preview"
              style={{ width: '100%', display: 'block', borderRadius: 14 }}
            />
            <button
              onClick={download}
              style={{
                position: 'absolute', bottom: '0.8rem', right: '0.8rem',
                background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.2)',
                color: '#fff', borderRadius: 8, padding: '0.4rem 0.8rem',
                cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600, backdropFilter: 'blur(8px)',
              }}
            >
              ⬇ Download
            </button>
          </div>
          <button
            className="btn btn-secondary"
            onClick={generate}
            style={{ marginTop: '0.75rem', fontSize: '0.85rem' }}
          >
            🔄 Regenerate
          </button>
        </div>
      )}

      <div className="nav-row">
        <button className="btn btn-secondary" onClick={onBack}>← Back</button>
        <button className="btn btn-primary" onClick={onConfirm}>
          Confirm Event 🎉
        </button>
      </div>
    </div>
  );
}
