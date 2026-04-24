'use client';

import { useFormStatus } from 'react-dom';
import { addProject } from '../actions/projects';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button 
      type="submit" 
      disabled={pending} 
      style={{ 
        padding: '8px 20px', 
        background: '#1B8C3E', 
        color: 'white', 
        border: 'none', 
        borderRadius: 8, 
        cursor: 'pointer',
        fontWeight: 600,
        transition: 'all 0.2s ease',
        opacity: pending ? 0.7 : 1
      }}
    >
      {pending ? 'Création...' : '+ Nouveau projet'}
    </button>
  );
}

export default function AddProjectForm() {
  return (
    <div className="card" style={{ marginBottom: '2rem', padding: '1.5rem' }}>
      <form action={addProject} style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <input 
          name="name" 
          placeholder="Nom du projet" 
          required 
          style={{ 
            padding: '8px 12px', 
            borderRadius: 6, 
            border: '1px solid #cbd5e1',
            flex: 1,
            outline: 'none'
          }} 
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <label style={{ fontSize: '0.875rem', color: '#64748b' }}>Couleur:</label>
          <input 
            name="color" 
            type="color" 
            defaultValue="#3498db" 
            style={{ 
              width: 40, 
              height: 40, 
              border: 'none', 
              background: 'none', 
              cursor: 'pointer' 
            }} 
          />
        </div>
        <SubmitButton />
      </form>
    </div>
  );
}
