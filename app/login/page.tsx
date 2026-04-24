'use client';

import { useActionState } from 'react';
import { login } from '../actions/auth';

export default function LoginPage() {
  const [state, formAction, pending] = useActionState(login, null);

  return (
    <div style={{ 
      padding: '4rem 1rem', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center' 
    }}>
      <div style={{ 
        background: 'white', 
        padding: '3rem', 
        borderRadius: '16px', 
        boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', 
        width: '100%', 
        maxWidth: '450px',
        border: '1px solid #e2e8f0'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 style={{ color: '#1B8C3E', fontSize: '2rem', marginBottom: '0.5rem' }}>TaskFlow</h1>
          <p style={{ color: '#64748b' }}>Connectez-vous pour continuer</p>
        </div>

        {state?.error && (
          <div style={{ 
            background: '#fee2e2', 
            color: '#b91c1c', 
            padding: '1rem', 
            borderRadius: '8px', 
            marginBottom: '1.5rem',
            fontSize: '0.875rem',
            textAlign: 'center'
          }}>
            {state.error}
          </div>
        )}

        <form action={formAction} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="email" style={{ fontWeight: 600, fontSize: '0.875rem', color: '#334155' }}>Email</label>
            <input 
              name="email"
              type="email" 
              placeholder="admin@taskflow.com" 
              required 
              style={{ 
                padding: '0.75rem 1rem', 
                borderRadius: '8px', 
                border: '1px solid #cbd5e1',
                fontSize: '1rem',
                outline: 'none'
              }} 
            />
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label htmlFor="password" style={{ fontWeight: 600, fontSize: '0.875rem', color: '#334155' }}>Mot de passe</label>
            <input 
              name="password"
              type="password" 
              placeholder="password123" 
              required 
              style={{ 
                padding: '0.75rem 1rem', 
                borderRadius: '8px', 
                border: '1px solid #cbd5e1',
                fontSize: '1rem',
                outline: 'none'
              }} 
            />
          </div>

          <button 
            type="submit" 
            disabled={pending} 
            style={{ 
              padding: '1rem', 
              background: '#1B8C3E', 
              color: 'white', 
              border: 'none', 
              borderRadius: '8px', 
              cursor: pending ? 'not-allowed' : 'pointer',
              fontWeight: 700,
              fontSize: '1rem',
              marginTop: '1rem',
              transition: 'all 0.2s ease',
              opacity: pending ? 0.7 : 1
            }}
          >
            {pending ? 'Connexion en cours...' : 'Se connecter'}
          </button>
        </form>
      </div>
    </div>
  );
}
