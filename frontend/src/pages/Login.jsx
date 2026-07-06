import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import Navbar from '../components/Navbar.jsx';
import { NeedleThread } from '../components/Illustrations.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await login(form.email, form.password);
      navigate(user.role === 'admin' ? '/admin' : '/client');
    } catch {
      setError('Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Illustration */}
          <div className="text-center mb-8 animate-scale-in">
            <div className="flex justify-center mb-6">
              <NeedleThread />
            </div>
            <h1 className="section-title text-3xl">Welcome Back</h1>
            <p className="section-subtitle text-base">Sign in to your atelier account</p>
          </div>

          {/* Form */}
          <form onSubmit={submit} className="card space-y-4">
            {error && (
              <div className="p-4 rounded-lg animate-slide-up" style={{
                background: 'rgba(220, 100, 100, 0.1)',
                border: '2px solid rgba(220, 100, 100, 0.3)',
                color: '#c23030'
              }}>
                <p className="text-sm font-semibold">{error}</p>
              </div>
            )}

            <div className="space-y-2">
              <label className="block text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Email</label>
              <input
                type="email"
                className="input-field"
                placeholder="your@email.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Password</label>
              <input
                type="password"
                className="input-field"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full mt-6 disabled:opacity-50"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm" style={{ color: 'var(--color-neutral-dark)' }}>
              New to the atelier?{' '}
              <Link to="/register" className="font-semibold" style={{ color: 'var(--color-secondary)' }}>
                Create an account
              </Link>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
