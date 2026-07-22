export default function Testimonials() {
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', paddingTop: '68px' }}>
      <section style={{ padding: '80px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, marginBottom: '24px', color: '#000' }}>
          Client Testimonials
        </h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Real results from real businesses using our AI website and agent system.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              style={{
                border: '1px solid #e0e0e0',
                borderRadius: '12px',
                padding: '24px',
                background: '#f9f9f9',
              }}
            >
              <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                {[...Array(5)].map((_, j) => (
                  <span key={j} style={{ fontSize: '18px' }}>⭐</span>
                ))}
              </div>
              <p style={{ fontSize: '14px', color: '#333', marginBottom: '16px', fontStyle: 'italic' }}>
                "This system completely transformed how we generate leads. We're now getting 3x more qualified prospects every month."
              </p>
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#000' }}>
                Client Name {i}
              </p>
              <p style={{ fontSize: '12px', color: '#666' }}>
                Industry • Location
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
