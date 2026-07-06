import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client from '../../api/client.js';
import Navbar from '../../components/Navbar.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { Tape } from '../../components/Illustrations.jsx';

export default function ClientDashboard() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    client.get('/orders')
      .then((response) => setOrders(response.data))
      .catch(() => setError('Unable to load your orders'));
  }, []);

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 animate-slide-up">
          <h1 className="section-title text-5xl">My Orders</h1>
          <p className="section-subtitle">Track your custom creations and their progress</p>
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

        {orders.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2">
            {orders.map((order, index) => (
              <Link
                key={order.id}
                to={`/client/orders/${order.id}`}
                className="card group hover:shadow-xl animate-scale-in transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold group-hover:" style={{ color: 'var(--color-primary)' }}>
                      {order.title}
                    </h2>
                    <p className="text-sm mt-1" style={{ color: 'var(--color-neutral-dark)' }}>
                      {order.description ? order.description.substring(0, 60) + (order.description.length > 60 ? '...' : '') : 'No description'}
                    </p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>

                <div className="pt-4" style={{ borderTop: '1px solid rgba(229, 223, 227, 0.5)' }}>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold" style={{ color: 'var(--color-neutral-dark)' }}>
                      {order.due_date ? `Due: ${new Date(order.due_date).toLocaleDateString()}` : 'No due date'}
                    </span>
                    <span className="text-lg" style={{ color: 'var(--color-primary)' }}>→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : !error ? (
          <div className="card text-center py-16 animate-scale-in">
            <div className="text-4xl mb-4">🌟</div>
            <h2 className="text-xl font-semibold mb-2" style={{ color: 'var(--color-dark)' }}>No Orders Yet</h2>
            <p style={{ color: 'var(--color-neutral-dark)' }}>
              Your custom creations will appear here. Contact the atelier to start your order!
            </p>
          </div>
        ) : null}
      </main>
    </div>
  );
}
