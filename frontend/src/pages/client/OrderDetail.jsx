import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import client from '../../api/client.js';
import Navbar from '../../components/Navbar.jsx';
import StatusBadge from '../../components/StatusBadge.jsx';
import { Check } from '../../components/Illustrations.jsx';

const steps = ['Received', 'In Progress', 'Ready', 'Delivered'];

export default function ClientOrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    client.get(`/orders/${id}`)
      .then((response) => setOrder(response.data))
      .catch(() => setError('Unable to load order'));
  }, [id]);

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
          <p style={{ color: 'var(--color-neutral-dark)' }}>Loading your order...</p>
        </main>
      </div>
    );
  }

  const currentIndex = steps.indexOf(order.status);

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #faf7f5 0%, #f5f0ed 100%)' }}>
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <Link to="/client" className="inline-flex items-center text-sm font-semibold" style={{ color: 'var(--color-primary)' }}>
          ← My Orders
        </Link>

        <div className="mt-8 card animate-scale-in">
          {/* Header */}
          <div className="mb-8 pb-8" style={{ borderBottom: '2px solid var(--color-neutral)' }}>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold" style={{ color: 'var(--color-dark)' }}>{order.title}</h1>
                {order.description && (
                  <p className="mt-2" style={{ color: 'var(--color-neutral-dark)' }}>{order.description}</p>
                )}
              </div>
              <div className="flex-shrink-0">
                <StatusBadge status={order.status} />
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold mb-6" style={{ color: 'var(--color-dark)' }}>Your Order Timeline</h2>

            <div className="space-y-4 relative">
              {/* Timeline Line */}
              <div
                className="absolute left-5 top-0 w-1 h-full rounded-full"
                style={{
                  background: `linear-gradient(to bottom, var(--color-primary) 0%, var(--color-primary) ${((currentIndex + 1) / steps.length) * 100}%, var(--color-neutral) ${((currentIndex + 1) / steps.length) * 100}%, var(--color-neutral) 100%)`
                }}
              />

              {steps.map((step, index) => {
                const isActive = index <= currentIndex;
                const isCurrent = index === currentIndex;

                return (
                  <div key={step} className="flex gap-4 relative" style={{ animationDelay: `${index * 100}ms` }}>
                    {/* Circle */}
                    <div className="flex-shrink-0 relative z-10">
                      <div
                        className="w-12 h-12 rounded-full flex items-center justify-center font-semibold transition-all duration-300 transform hover:scale-110"
                        style={{
                          background: isActive ? 'var(--color-primary)' : 'var(--color-neutral)',
                          color: isActive ? 'white' : 'var(--color-neutral-dark)',
                          boxShadow: isCurrent ? '0 0 0 8px rgba(139, 90, 142, 0.1)' : 'none'
                        }}
                      >
                        {isActive ? '✓' : index + 1}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="pt-2">
                      <p
                        className="font-semibold"
                        style={{
                          color: isActive ? 'var(--color-primary)' : 'var(--color-neutral-dark)'
                        }}
                      >
                        {step}
                      </p>
                      <p className="text-sm" style={{ color: 'var(--color-neutral-dark)' }}>
                        {isActive ? (isCurrent ? 'Currently in progress' : 'Completed') : 'Pending'}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info Box */}
          <div
            className="p-6 rounded-lg"
            style={{
              background: 'rgba(139, 90, 142, 0.05)',
              border: '2px solid var(--color-neutral)'
            }}
          >
            <p className="text-sm" style={{ color: 'var(--color-dark)' }}>
              <strong>📧 Email Notification:</strong> We'll send you a confirmation email when your order reaches the "Ready" status, so you can come pick it up!
            </p>
          </div>

          {/* Order Details */}
          {order.due_date && (
            <div className="mt-8 pt-8" style={{ borderTop: '2px solid var(--color-neutral)' }}>
              <p style={{ color: 'var(--color-neutral-dark)' }}>
                <strong>Due Date:</strong> {new Date(order.due_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
