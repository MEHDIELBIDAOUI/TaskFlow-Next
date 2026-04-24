export default function Home() {
  return (
    <div style={{ 
      padding: '4rem 2rem', 
      textAlign: 'center',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '1.5rem',
      maxWidth: '800px',
      margin: '0 auto'
    }}>
      <h1 style={{ fontSize: '3rem', color: '#1e293b', marginBottom: '0.5rem' }}>Bienvenue sur <span style={{ color: '#1B8C3E' }}>TaskFlow</span></h1>
      <p style={{ fontSize: '1.25rem', color: '#64748b', marginBottom: '2rem' }}>
        La solution moderne pour la gestion de projets collaboratifs. 
        Organisez, suivez et collaborez en toute simplicité.
      </p>
      <div style={{ display: 'flex', gap: '1rem' }}>
        <a href="/login" style={{ 
          padding: '1rem 2.5rem', 
          background: '#1B8C3E', 
          color: 'white', 
          borderRadius: '50px',
          fontWeight: 600,
          boxShadow: '0 4px 15px rgba(27, 140, 62, 0.3)'
        }}>
          Commencer maintenant
        </a>
        <a href="/dashboard" style={{ 
          padding: '1rem 2.5rem', 
          background: 'white', 
          color: '#1B8C3E', 
          border: '2px solid #1B8C3E',
          borderRadius: '50px',
          fontWeight: 600
        }}>
          Voir le Dashboard
        </a>
      </div>
    </div>
  );
}
