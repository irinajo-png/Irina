import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import client from '../../api/client.js';
import Navbar from '../../components/Navbar.jsx';
import { Scissors } from '../../components/Illustrations.jsx';

const measurementFields = [
  { key: 'chest', label: 'Chest', icon: '📏' },
  { key: 'waist', label: 'Waist', icon: '⌀' },
  { key: 'hips', label: 'Hips', icon: '📐' },
  { key: 'inseam', label: 'Inseam', icon: '↕️' },
  { key: 'bust', label: 'Bust', icon: '◯' },
  { key: 'length', label: 'Length', icon: '📏' },
  { key: 'shoulders', label: 'Shoulders', icon: '↔️' },
  { key: 'sleeve', label: 'Sleeve', icon: '🎽' }
];

export default function NewOrder() {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    clientId: '',
    title: '',
    description: '',
    measurements: measurementFields.reduce((accumulator, field) => {
      accumulator[field.key] = '';
      return accumulator;
    }, {}),
    dueDate: '',
    notes: ''
  });

  useEffect(() => {
    client.get('/users/clients')
      .then((response) => setClients(response.data))
      .catch(() => setError('Unable to load clients'));
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        clientId: Number(form.clientId),
        title: form.title,
        description: form.description,
        measurements: form.measurements,
        dueDate: form.dueDate,
        notes: form.notes
      };
      const response = await client.post('/orders', payload);
      navigate(`/admin/orders/${response.data.id}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to create order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 animate-slide-up">
          <Link to="/admin" className="inline-flex items-center text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
            ← Back to Dashboard
          </Link>
          <h1 className="section-title text-4xl mt-4">Create New Order</h1>
          <p className="section-subtitle">Register a custom sewing order for a client</p>
        </div>

        {error && (
          <div className="mb-8 p-4 rounded-lg animate-slide-up" style={{
            background: 'rgba(220, 100, 100, 0.1)',
            border: '2px solid rgba(220, 100, 100, 0.3)',
            color: '#c23030'
          }}>
            <p className="text-sm font-semibold">{error}</p>
          </div>
        )}

        <form onSubmit={submit} className="card space-y-8 animate-scale-in">
          {/* Client Selection */}
          <div className="space-y-3">
            <label className="block text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Client *</label>
            <select
              value={form.clientId}
              onChange={(e) => setForm({ ...form, clientId: e.target.value })}
              className="input-field"
              required
            >
              <option value="">Select a client from the list</option>
              {clients.map((clientRecord) => (
                <option key={clientRecord.id} value={clientRecord.id}>
                  {clientRecord.name} ({clientRecord.email})
                </option>
              ))}
            </select>
          </div>

          {/* Basic Info */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-3 sm:col-span-2">
              <label className="block text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Order Title *</label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="input-field"
                placeholder="e.g., Wedding Dress, Custom Blazer"
                required
              />
            </div>
            <div className="space-y-3 sm:col-span-2">
              <label className="block text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="input-field resize-none"
                placeholder="Describe the design, style, fabric preferences, and any special details"
                rows="4"
              />
            </div>
          </div>

          {/* Measurements Section */}
          <div className="p-6 rounded-xl" style={{ background: 'rgba(139, 90, 142, 0.05)', border: '2px solid var(--color-neutral)' }}>
            <h2 className="text-lg font-semibold mb-2" style={{ color: 'var(--color-dark)' }}>Body Measurements</h2>
            <p className="text-sm mb-6" style={{ color: 'var(--color-neutral-dark)' }}>Enter each measurement in centimeters. Leave empty if not needed.</p>
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
              {measurementFields.map((field) => (
                <div key={field.key} className="space-y-2">
                  <label className="block text-xs font-semibold" style={{ color: 'var(--color-dark)' }}>
                    {field.icon} {field.label}
                  </label>
                  <input
                    type="number"
                    value={form.measurements[field.key]}
                    onChange={(event) => setForm({
                      ...form,
                      measurements: { ...form.measurements, [field.key]: event.target.value }
                    })}
                    className="input-field text-sm"
                    placeholder="cm"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Due Date and Notes */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-3">
              <label className="block text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Due Date</label>
              <input
                type="date"
                value={form.dueDate}
                onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                className="input-field"
              />
            </div>
            <div className="space-y-3">
              <label className="block text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Additional Notes</label>
              <input
                value={form.notes}
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                className="input-field"
                placeholder="Any special instructions"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary disabled:opacity-50"
            >
              {loading ? 'Creating...' : '✓ Create Order'}
            </button>
            <Link
              to="/admin"
              className="btn-outline"
            >
              Cancel
            </Link>
          </div>
        </form>
      </main>
    </div>
  );
}
