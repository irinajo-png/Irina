import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { ThreadSpool } from './Illustrations.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-neutral-200/30">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link to={user?.role === 'admin' ? '/admin' : '/client'} className="flex items-center gap-3 transition-all duration-300 hover:scale-105">
            <div className="relative">
              <ThreadSpool />
              <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-secondary animate-pulse" />
            </div>
            <div>
              <h1 className="text-2xl font-bold" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--color-primary)' }}>
                Sewing Atelier
              </h1>
              <p className="text-xs" style={{ color: 'var(--color-neutral-dark)' }}>Couture by Design</p>
            </div>
          </Link>

          <nav className="flex items-center gap-4">
            {user && (
              <>
                <div className="hidden sm:flex items-center gap-3">
                  <div className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300" style={{
                    background: 'rgba(139, 90, 142, 0.1)',
                    color: 'var(--color-primary)'
                  }}>
                    {user.role === 'admin' ? '👔 Admin' : '✨ Client'}
                  </div>
                </div>
                <button
                  onClick={logout}
                  className="px-4 py-2 rounded-lg font-semibold transition-all duration-300 text-sm"
                  style={{
                    background: 'rgba(139, 90, 142, 0.1)',
                    color: 'var(--color-primary)',
                    border: '2px solid var(--color-primary)'
                  }}
                >
                  Logout
                </button>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
