import React, { useState } from 'react';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('Please fill in all fields.'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onLogin({ email: form.email, name: form.email.split('@')[0] });
    }, 800);
  };

  return (
    <div className="page">
      <div className="login-wrap">
        {/* Hero */}
        <div className="login-hero">
          <div className="brand">Eventelligence</div>
          <div className="tagline">Plan smarter. Celebrate bigger.</div>
        </div>

        {/* Card */}
        <div className="card">
          <h2 style={{ marginBottom: '0.3rem' }}>Welcome back</h2>
          <p className="step-label">Sign in to start planning your event</p>

          <form onSubmit={submit}>
            <div className="input-group">
              <label>Email address</label>
              <input
                type="email" name="email" placeholder="you@example.com"
                value={form.email} onChange={handle} autoComplete="email"
              />
            </div>
            <div className="input-group">
              <label>Password</label>
              <input
                type="password" name="password" placeholder="••••••••"
                value={form.password} onChange={handle} autoComplete="current-password"
              />
            </div>

            {error && (
              <p style={{ color: '#f72585', fontSize: '0.82rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                ⚠ {error}
              </p>
            )}

            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? '⏳ Signing in...' : 'Sign In →'}
            </button>
          </form>

          <div className="divider" />

          <p style={{ textAlign: 'center', fontSize: '0.85rem', color: '#666' }}>
            New here?{' '}
            <span style={{ color: '#f72585', cursor: 'pointer', fontWeight: 600 }}>
              Create a free account
            </span>
          </p>
        </div>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.75rem', color: '#444' }}>
          eventelligence.in · All rights reserved
        </p>
      </div>
    </div>
  );
}
