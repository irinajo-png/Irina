import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import client from '../../api/client.js';
import Navbar from '../../components/Navbar.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { ThreadSpool, Scissors } from '../../components/Illustrations.jsx';

const statusOrder = ['Received', 'In Progress', 'Ready', 'Delivered'];
const statuses = [
  { label: 'All', icon: '📦', color: '#8b5a8e' },
  { label: 'Received', icon: '📥', color: '#8b5a8e' },
  { label: 'In Progress', icon: '✂️', color: '#d4a574' },
  { label: 'Ready', icon: '✨', color: '#6b9f7f' },
  { label: 'Delivered', icon: '🎀', color: '#e8b4a8' }
];

export default function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    client.get('/orders')
      .then((response) => setOrders(response.data))
      .catch(() => setError('Unable to load orders'));
  }, []);

  const totals = {
    all: orders.length,
    ...Object.fromEntries(statusOrder.map((status) => [status, orders.filter((order) => order.status === status).length]))
  };

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 animate-slide-up">
          <h1 className="section-title text-5xl">Admin Dashboard</h1>
          <p className="section-subtitle">Manage orders and track atelier progress</p>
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

        {/* Stats Cards */}
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 mb-12">
          {statuses.map((stat, index) => {
            const value = stat.label === 'All' ? totals.all : totals[stat.label] || 0;
            return (
              <div
                key={stat.label}
                className="card animate-scale-in hover:shadow-lg"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold" style={{ color: 'var(--color-neutral-dark)' }}>{
                      stat.label
                    }</p>
                    <p className="text-4xl font-bold mt-2" style={{ color: stat.color }}>{
                      value || 0
                    }</p>
                  </div>
                  <div className="text-3xl opacity-30">{stat.icon}</div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Header with Action */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--color-dark)' }}>Recent Orders</h2>
            <p className="text-sm" style={{ color: 'var(--color-neutral-dark)' }}>Latest updates from your clients</p>
          </div>
          <Link
            to="/admin/orders/new"
            className="btn-primary whitespace-nowrap"
          >
            + New Order
          </Link>
        </div>

        {/* Orders Grid */}
        {orders.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {orders.slice(0, 6).map((order, index) => (
              <Link
                key={order.id}
                to={`/admin/orders/${order.id}`}
                className="card group hover:shadow-xl animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg group-hover:" style={{ color: 'var(--color-primary)' }}>
                      {order.title}
                    </h3>
                    <p className="text-sm" style={{ color: 'var(--color-neutral-dark)' }}>
                      {order.client_name}
                    </p>
                  </div>
                  <StatusBadge status={order.status} />
                </div>
                <div className="pt-4 border-t" style={{ borderColor: 'rgba(229, 223, 227, 0.5)' }}>
                  <p className="text-xs" style={{ color: 'var(--color-neutral-dark)' }}>
                    Due: {order.due_date ? new Date(order.due_date).toLocaleDateString() : 'Not set'}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <div className="text-4xl mb-4">📭</div>
            <p style={{ color: 'var(--color-neutral-dark)' }}>No orders yet. Create your first order!</p>
          </div>
        )}
      </main>
    </div>
  );
}
