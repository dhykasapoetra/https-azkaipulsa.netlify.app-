export default function Home() {
  return (
    <main style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      textAlign: 'center'
    }}>
      <h1 style={{
        fontSize: '3rem',
        marginBottom: '1rem',
        fontWeight: 'bold'
      }}>
        SMPN 13 Bulukumba
      </h1>
      <p style={{
        fontSize: '1.5rem',
        maxWidth: '600px',
        lineHeight: '1.6'
      }}>
        Membentuk generasi cerdas dan berkarakter
      </p>
      <div style={{
        marginTop: '2rem',
        padding: '1rem 2rem',
        background: 'rgba(255, 255, 255, 0.2)',
        borderRadius: '8px',
        backdropFilter: 'blur(10px)'
      }}>
        <p style={{ fontSize: '1rem' }}>
          ✓ Vercel Web Analytics Configured
        </p>
      </div>
    </main>
  )
}
