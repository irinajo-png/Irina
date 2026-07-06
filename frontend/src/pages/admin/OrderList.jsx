import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client from '../../api/client.js';
import Navbar from '../../components/Navbar.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');
  const [savingId, setSavingId] = useState(null);

  useEffect(() => {
    client.get('/orders')
      .then((response) => setOrders(response.data))
      .catch(() => setError('Unable to load orders'));
  }, []);

  const updateStatus = async (id, status) => {
    setSavingId(id);
    setError('');
    try {
      await client.patch(`/orders/${id}/status`, { status });
      setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)));
    } catch {
      setError('Unable to update order status');
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 animate-slide-up">
          <h1 className="section-title text-5xl">All Orders</h1>
          <p className="section-subtitle">Update order status and manage the atelier queue</p>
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

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <p style={{ color: 'var(--color-neutral-dark)' }} className="text-sm">
              {orders.length} {orders.length === 1 ? 'order' : 'orders'} in progress
            </p>
          </div>
          <Link to="/admin/orders/new" className="btn-primary">
            + Add New Order
          </Link>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block card overflow-hidden">
          <table className="w-full">
            <thead style={{ background: 'rgba(139, 90, 142, 0.05)', borderBottom: '2px solid var(--color-neutral)' }}>
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Order</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Client</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Due Date</th>
                <th className="px-6 py-4 text-left text-sm font-semibold" style={{ color: 'var(--color-dark)' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order, index) => (
                <tr key={order.id} style={{ borderBottom: '1px solid rgba(229, 223, 227, 0.5)', animation: `slide-up 0.3s ease-out ${index * 50}ms forwards`, opacity: 0 }}>
                  <td className="px-6 py-4">
                    <Link to={`/admin/orders/${order.id}`} className="font-semibold" style={{ color: 'var(--color-primary)', textDecoration: 'none' }}>
                      {order.title}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--color-neutral-dark)' }}>{order.client_name}</td>
                  <td className="px-6 py-4">
                    <StatusBadge status={order.status} />
                  </td>
                  <td className="px-6 py-4 text-sm" style={{ color: 'var(--color-neutral-dark)' }}>
                    {order.due_date ? new Date(order.due_date).toLocaleDateString() : '-'}
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={order.status}
                      onChange={(event) => updateStatus(order.id, event.target.value)}
                      disabled={savingId === order.id}
                      className="input-field w-32 text-sm"
                    >
                      {['Received', 'In Progress', 'Ready', 'Delivered'].map((status) => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {!orders.length && (
            <div className="text-center py-12">
              <p style={{ color: 'var(--color-neutral-dark)' }}>No orders found</p>
            </div>
          )}
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden grid gap-4">
          {orders.map((order, index) => (
            <Link
              key={order.id}
              to={`/admin/orders/${order.id}`}
              className="card animate-scale-in group"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold" style={{ color: 'var(--color-primary)' }}>{order.title}</h3>
                  <p className="text-sm" style={{ color: 'var(--color-neutral-dark)' }}>{order.client_name}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <div className="flex items-center justify-between pt-3" style={{ borderTop: '1px solid rgba(229, 223, 227, 0.5)' }}>
                <span className="text-xs" style={{ color: 'var(--color-neutral-dark)' }}>
                  Due: {order.due_date ? new Date(order.due_date).toLocaleDateString() : 'Not set'}
                </span>
                <select
                  value={order.status}
                  onChange={(e) => { e.preventDefault(); updateStatus(order.id, e.target.value); }}
                  onClick={(e) => e.stopPropagation()}
                  disabled={savingId === order.id}
                  className="input-field w-24 text-xs"
                >
                  {['Received', 'In Progress', 'Ready', 'Delivered'].map((status) => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </Link>
          ))}
        </div>

        {!orders.length && (
          <div className="card text-center py-12">
            <p style={{ color: 'var(--color-neutral-dark)' }}>No orders yet. Start by creating a new order.</p>
          </div>
        )}
      </main>
    </div>
  );
}
