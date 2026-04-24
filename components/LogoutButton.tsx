'use client';

import { logoutAction } from '../app/actions/auth';

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button 
        type="submit" 
        style={{ 
          background: 'rgba(255,255,255,0.1)', 
          border: '1px solid rgba(255,255,255,0.3)', 
          color: 'white', 
          padding: '6px 14px', 
          borderRadius: '6px', 
          cursor: 'pointer',
          fontSize: '0.875rem',
          fontWeight: 600,
          transition: 'all 0.2s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.2)'}
        onMouseOut={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
      >
        Déconnexion
      </button>
    </form>
  );
}
