const AUDIENCES = [
  { name: 'HVAC Contractors', slug: 'hvac' },
  { name: 'Plumbing Services', slug: 'plumbing' },
  { name: 'Roofing Companies', slug: 'roofing' },
  { name: 'Real Estate Agents', slug: 'real-estate' },
  { name: 'Dental Practices', slug: 'dental' },
  { name: 'Construction Firms', slug: 'construction' },
  { name: 'Fitness Studios', slug: 'fitness' },
  { name: 'Legal Firms', slug: 'legal' },
];

export default function AudiencesHub() {
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', paddingTop: '68px' }}>
      <section style={{ padding: '80px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, marginBottom: '24px', color: '#000' }}>
          Audience Pages
        </h1>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Specialized solutions for different industries and business types.
        </p>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
          {AUDIENCES.map((audience) => (
            <a
              key={audience.slug}
              href={`/audience/${audience.slug}`}
              style={{
                display: 'block',
                padding: '32px 24px',
                border: '1px solid #e0e0e0',
                borderRadius: '12px',
                background: '#f9f9f9',
                textDecoration: 'none',
                color: '#000',
                transition: 'all 0.2s',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = '#F97316';
                e.currentTarget.style.background = '#fff5f0';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = '#e0e0e0';
                e.currentTarget.style.background = '#f9f9f9';
              }}
            >
              <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>
                {audience.name}
              </h3>
              <p style={{ fontSize: '14px', color: '#666' }}>
                Tailored solutions for {audience.name.toLowerCase()}
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
