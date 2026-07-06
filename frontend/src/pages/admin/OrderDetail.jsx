import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import client from '../../api/client.js';
import Navbar from '../../components/Navbar.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';

function parseMeasurements(measurements) {
  if (!measurements) {
    return null;
  }

  try {
    return JSON.parse(measurements);
  } catch {
    return null;
  }
}

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState('Received');
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    client.get(`/orders/${id}`)
      .then((response) => {
        setOrder(response.data);
        setStatus(response.data.status);
      })
      .catch(() => setError('Unable to load order'));
  }, [id]);

  const save = async () => {
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await client.patch(`/orders/${id}/status`, { status });
      setOrder((current) => ({ ...current, status }));
      setMessage('Order status updated successfully');
    } catch {
      setError('Unable to update status');
    } finally {
      setLoading(false);
    }
  };

  if (error && !order) {
    return (
      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-12">
          <div className="p-4 rounded-lg" style={{
            background: 'rgba(220, 100, 100, 0.1)',
            border: '2px solid rgba(220, 100, 100, 0.3)',
            color: '#c23030'
          }}>
            <p className="text-sm font-semibold">{error}</p>
          </div>
        </main>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
        <Navbar />
        <main className="mx-auto max-w-4xl px-4 py-12 text-center">
          <p style={{ color: 'var(--color-neutral-dark)' }}>Loading order...</p>
        </main>
      </div>
    );
  }

  const measurements = parseMeasurements(order.measurements);

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link to="/admin/orders" className="inline-flex items-center text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
          ← All Orders
        </Link>

        {message && (
          <div className="mt-4 p-4 rounded-lg animate-slide-up" style={{
            background: 'rgba(107, 159, 127, 0.1)',
            border: '2px solid rgba(107, 159, 127, 0.3)',
            color: '#6b9f7f'
          }}>
            <p className="text-sm font-semibold">{message}</p>
          </div>
        )}

        {error && (
          <div className="mt-4 p-4 rounded-lg" style={{
            background: 'rgba(220, 100, 100, 0.1)',
            border: '2px solid rgba(220, 100, 100, 0.3)',
            color: '#c23030'
          }}>
            <p className="text-sm font-semibold">{error}</p>
          </div>
        )}

        <div className="mt-8 card animate-scale-in">
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8 pb-8" style={{ borderBottom: '2px solid var(--color-neutral)' }}>
            <div>
              <h1 className="text-3xl font-bold" style={{ color: 'var(--color-dark)' }}>{order.title}</h1>
              <p className="mt-2" style={{ color: 'var(--color-neutral-dark)' }}>
                <strong>Client:</strong> {order.client_name} ({order.client_email})
              </p>
            </div>
            <div className="flex-shrink-0">
              <StatusBadge status={order.status} />
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Left Column */}
            <div className="space-y-6">
              <div>
                <h2 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-dark)' }}>Description</h2>
                <p style={{ color: 'var(--color-neutral-dark)' }}>
                  {order.description || '—'}
                </p>
              </div>

              <div>
                <h2 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-dark)' }}>Additional Notes</h2>
                <p style={{ color: 'var(--color-neutral-dark)' }}>
                  {order.notes || '—'}
                </p>
              </div>

              <div>
                <h2 className="text-sm font-semibold mb-2" style={{ color: 'var(--color-dark)' }}>Due Date</h2>
                <p style={{ color: 'var(--color-neutral-dark)' }}>
                  {order.due_date ? new Date(order.due_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) : '—'}
                </p>
              </div>
            </div>

            {/* Right Column - Measurements */}
            <div>
              <h2 className="text-sm font-semibold mb-4" style={{ color: 'var(--color-dark)' }}>Measurements</h2>
              {measurements && Object.keys(measurements).length > 0 ? (
                <div className="grid gap-3 sm:grid-cols-2">
                  {Object.entries(measurements).map(([label, value]) => (
                    <div
                      key={label}
                      className="p-4 rounded-lg transition-all duration-300"
                      style={{
                        background: 'rgba(139, 90, 142, 0.05)',
                        border: '2px solid var(--color-neutral)'
                      }}
                    >
                      <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--color-neutral-dark)' }}>
                        {label}
                      </p>
                      <p className="mt-1 text-lg font-semibold" style={{ color: 'var(--color-primary)' }}>
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--color-neutral-dark)' }}>—</p>
              )}
            </div>
          </div>

          {/* Status Update Section */}
          <div className="mt-8 pt-8" style={{ borderTop: '2px solid var(--color-neutral)' }}>
            <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--color-dark)' }}>Update Status</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="input-field sm:w-48"
              >
                {['Received', 'In Progress', 'Ready', 'Delivered'].map((value) => (
                  <option key={value} value={value}>{value}</option>
                ))}
              </select>
              <button
                onClick={save}
                disabled={loading}
                className="btn-primary disabled:opacity-50"
              >
                {loading ? 'Saving...' : '✓ Save Status'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
