export default function Company() {
  return (
    <div style={{ background: '#ffffff', minHeight: '100vh', paddingTop: '68px' }}>
      <section style={{ padding: '80px 24px', maxWidth: '1280px', margin: '0 auto' }}>
        <h1 style={{ fontSize: '48px', fontWeight: 800, marginBottom: '24px', color: '#000' }}>
          Company
        </h1>
        
        <div style={{ maxWidth: '800px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 700, marginTop: '40px', marginBottom: '16px', color: '#000' }}>
            Our Mission
          </h2>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.8, marginBottom: '32px' }}>
            We're building the future of sales and marketing for small and medium-sized businesses. Our mission is to make enterprise-level AI technology accessible and affordable for every business owner.
          </p>

          <h2 style={{ fontSize: '28px', fontWeight: 700, marginTop: '40px', marginBottom: '16px', color: '#000' }}>
            Our Values
          </h2>
          <ul style={{ fontSize: '16px', color: '#666', lineHeight: 1.8, marginBottom: '32px', paddingLeft: '20px' }}>
            <li style={{ marginBottom: '12px' }}>Transparency in everything we do</li>
            <li style={{ marginBottom: '12px' }}>Results-driven approach to every project</li>
            <li style={{ marginBottom: '12px' }}>Continuous innovation and improvement</li>
            <li style={{ marginBottom: '12px' }}>Customer success is our success</li>
          </ul>

          <h2 style={{ fontSize: '28px', fontWeight: 700, marginTop: '40px', marginBottom: '16px', color: '#000' }}>
            Leadership
          </h2>
          <p style={{ fontSize: '16px', color: '#666', lineHeight: 1.8 }}>
            Our team brings decades of combined experience in sales, marketing, technology, and AI.
          </p>
        </div>
      </section>
    </div>
  );
}
