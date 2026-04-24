import AddProjectForm from './AddProjectForm';
import { deleteProject } from '../actions/projects';

interface Project {
  id: string;
  name: string;
  color: string;
}

export default async function DashboardPage() {
  let projects: Project[] = [];
  let error = false;

  try {
    const res = await fetch('http://localhost:3000/api/projects', { 
      cache: 'no-store' 
    });
    if (!res.ok) throw new Error('Failed to fetch');
    projects = await res.json();
  } catch (err) {
    console.error(err);
    error = true;
  }

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ marginBottom: '2.5rem' }}>
        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', letterSpacing: '-1px' }}>Tableau de bord</h1>
        <p style={{ color: '#64748b', fontSize: '1.1rem' }}>Gérez vos {projects.length} projets actifs</p>
      </div>

      <AddProjectForm />

      {error ? (
        <div style={{ padding: '2rem', background: '#fee2e2', borderRadius: '12px', color: '#b91c1c', textAlign: 'center' }}>
          Impossible de charger les projets. Assurez-vous que le serveur est lancé.
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {projects.map(p => (
            <div 
              key={p.id} 
              className="project-card"
              style={{ justifyContent: 'space-between' }}
            >
              <a 
                href={`/projects/${p.id}`}
                style={{ display: 'flex', alignItems: 'center', gap: '1rem', flex: 1 }}
              >
                <span style={{ 
                  display: 'inline-block', 
                  width: '14px', 
                  height: '14px', 
                  borderRadius: '50%', 
                  background: p.color, 
                  boxShadow: `0 0 10px ${p.color}66`
                }} />
                <div style={{ flex: 1 }}>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.1rem' }}>{p.name}</h3>
                  <p style={{ fontSize: '0.75rem', color: '#94a3b8' }}>ID: {p.id}</p>
                </div>
              </a>
              
              <div style={{ display: 'flex', gap: '8px' }}>
                <form action={deleteProject}>
                  <input type="hidden" name="id" value={p.id} />
                  <button 
                    type="submit" 
                    style={{ 
                      background: '#fff1f2', 
                      color: '#e11d48', 
                      border: '1px solid #ffe4e6',
                      padding: '6px 10px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      fontSize: '1rem',
                      transition: 'all 0.2s ease'
                    }}
                    title="Supprimer le projet"
                  >
                    🗑️
                  </button>
                </form>
                <span className="arrow">→</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
