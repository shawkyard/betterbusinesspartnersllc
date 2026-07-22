import { useState } from 'react';
import { toast } from 'sonner';

export default function SalesRepsGated() {
  const [password, setPassword] = useState('');
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Replace with actual password or auth logic
    if (password === 'salesrep2026') {
      setAuthenticated(true);
      setError('');
    } else {
      setError('Incorrect password');
    }
  };

  if (!authenticated) {
    return (
      <div style={{ background: '#ffffff', minHeight: '100vh', paddingTop: '68px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 24px' }}>
          <div style={{ maxWidth: '400px', width: '100%' }}>
            <h1 style={{ fontSize: '32px', fontWeight: 800, marginBottom: '16px', color: '#000', textAlign: 'center' }}>
              Sales Reps Portal
            </h1>
            <p style={{ fontSize: '16px', color: '#666', marginBottom: '32px', textAlign: 'center' }}>
              This area is restricted to authorized sales representatives. Please enter your password to continue.
            </p>
            
            <form onSubmit={handleSubmit}>
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '8px',
                  fontSize: '16px',
                  marginBottom: '12px',
                  boxSizing: 'border-box',
                }}
              />
              {error && <p style={{ color: '#dc2626', fontSize: '14px', marginBottom: '12px' }}>{error}</p>}
              <button
                type="submit"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: '#F97316',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '16px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Access Portal
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', paddingTop: '68px' }}>
      <section style={{ padding: '80px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, marginBottom: '24px', color: '#000' }}>
          Sales Reps Portal
        </h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Commission tracking, sales resources, and performance dashboards.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {['Commission Tracker', 'Sales Resources', 'Lead Database', 'Performance Dashboard', 'Training Materials'].map((resource) => (
            <div
              key={resource}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '12px',
                padding: '24px',
                background: '#f9f9f9',
              }}
            >
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '12px' }}>
                {resource}
              </h3>
              <p style={{ fontSize: '14px', color: '#666', marginBottom: '16px' }}>
                Access your {resource.toLowerCase()} here
              </p>
              <button
                type="button"
                onClick={() => toast.info(`${resource} is coming soon — we’ll email you when it’s live.`)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '8px',
                  background: '#F97316',
                  color: '#fff',
                  border: 'none',
                  cursor: 'pointer',
                  fontWeight: 600,
                  fontSize: '14px',
                }}
              >
                View
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
