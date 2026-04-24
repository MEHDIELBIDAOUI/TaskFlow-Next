interface Project {
  id: string;
  name: string;
  color: string;
}

interface Props {
  params: Promise<{ id: string }>;
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;

  let project: Project | null = null;
  let error = '';

  try {
    const res = await fetch(`http://localhost:3000/api/projects/${id}`, { 
      cache: 'no-store' 
    });
    
    if (!res.ok) {
      if (res.status === 404) {
        error = 'Projet non trouvé';
      } else {
        throw new Error('Server error');
      }
    } else {
      project = await res.json();
    }
  } catch (err) {
    error = 'Erreur lors de la récupération du projet';
  }

  if (error || !project) {
    return (
      <div style={{ padding: '4rem 2rem', textAlign: 'center' }}>
        <h1 style={{ color: '#b91c1c', marginBottom: '1rem' }}>{error || 'Projet introuvable'}</h1>
        <p style={{ color: '#64748b', marginBottom: '2rem' }}>Désolé, nous ne trouvons pas le projet demandé.</p>
        <a href="/dashboard" style={{ color: '#1B8C3E', fontWeight: 600 }}>← Retour au Dashboard</a>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
      <a href="/dashboard" style={{ 
        color: '#64748b', 
        fontSize: '0.875rem', 
        display: 'inline-block', 
        marginBottom: '2rem',
        fontWeight: 500
      }}>
        ← Retour au Dashboard
      </a>

      <div style={{ 
        background: 'white', 
        padding: '3rem', 
        borderRadius: '16px', 
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <span style={{ 
            display: 'inline-block', 
            width: '24px', 
            height: '24px', 
            borderRadius: '50%', 
            background: project.color,
            boxShadow: `0 0 15px ${project.color}88`
          }} />
          <h1 style={{ fontSize: '2.5rem', letterSpacing: '-1px' }}>{project.name}</h1>
        </div>

        <div style={{ borderTop: '1px solid #e2e8f0', paddingTop: '2rem' }}>
          <p style={{ color: '#64748b', marginBottom: '1rem' }}><strong>ID du projet :</strong> {project.id}</p>
          <p style={{ color: '#64748b', marginBottom: '1rem' }}><strong>Statut :</strong> <span style={{ 
            background: '#dcfce7', 
            color: '#166534', 
            padding: '0.25rem 0.75rem', 
            borderRadius: '50px', 
            fontSize: '0.75rem',
            fontWeight: 700,
            textTransform: 'uppercase'
          }}>Actif</span></p>
          
          <div style={{ marginTop: '3rem', padding: '1.5rem', background: '#f8fafc', borderRadius: '12px', border: '1px dashed #cbd5e1' }}>
            <h3 style={{ marginBottom: '1rem' }}>Tâches récentes</h3>
            <p style={{ color: '#94a3b8', fontStyle: 'italic' }}>Aucune tâche affichée pour ce TP.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
