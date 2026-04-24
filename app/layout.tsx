import type { Metadata } from 'next';
import './globals.css';
import { cookies } from 'next/headers';
import LogoutButton from '../components/LogoutButton';

export const metadata: Metadata = {
  title: 'TaskFlow | Gestion de Projets',
  description: 'Gérez vos projets collaboratifs efficacement avec TaskFlow Next.',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get('session');
  const user = session ? JSON.parse(session.value) : null;

  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <header style={{ 
          background: '#1B8C3E', 
          color: 'white', 
          padding: '1rem 2rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          position: 'sticky',
          top: 0,
          zIndex: 100
        }}>
          <h2 style={{ margin: 0, fontWeight: 700, fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
            <a href="/" style={{ color: 'white' }}>TaskFlow</a>
          </h2>
          
          <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
            {user ? (
              <>
                <a href="/dashboard" style={{ color: 'white', fontWeight: 500, opacity: 0.9 }}>Dashboard</a>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '0.5rem', paddingLeft: '1.5rem', borderLeft: '1px solid rgba(255,255,255,0.2)' }}>
                  <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>{user.name}</span>
                  <LogoutButton />
                </div>
              </>
            ) : (
              <>
                <a href="/login" style={{ color: 'white', fontWeight: 500, opacity: 0.9 }}>Connexion</a>
              </>
            )}
          </nav>
        </header>

        <main style={{ minHeight: 'calc(100vh - 140px)' }}>
          {children}
        </main>

        <footer style={{ textAlign: 'center', padding: '2rem', color: '#64748b', fontSize: '0.875rem' }}>
          &copy; 2024 TaskFlow Next - EMSI TP Séance 2
        </footer>
      </body>
    </html>
  );
}
