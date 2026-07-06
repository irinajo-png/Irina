import { Router } from 'express';
import { db } from '../database/db.js';
import { requireAdmin, verifyToken } from '../middleware/auth.js';
import { sendReadyNotification } from '../services/email.js';

const router = Router();
const allowedStatuses = ['Received', 'In Progress', 'Ready', 'Delivered'];

function normalizeMeasurements(measurements) {
  if (!measurements) {
    return null;
  }

  const parsedMeasurements = typeof measurements === 'string' ? JSON.parse(measurements) : measurements;

  if (parsedMeasurements === null || typeof parsedMeasurements !== 'object' || Array.isArray(parsedMeasurements)) {
    throw new Error('Measurements must be a JSON object');
  }

  const cleanedMeasurements = Object.fromEntries(
    Object.entries(parsedMeasurements).filter(([, value]) => value !== '' && value !== null && value !== undefined)
  );

  return JSON.stringify(cleanedMeasurements, null, 2);
}

router.use(verifyToken);

router.get('/', (req, res) => {
  const orders = req.user.role === 'admin'
    ? db.prepare(
        `SELECT orders.*, users.name AS client_name, users.email AS client_email
         FROM orders
         JOIN users ON users.id = orders.client_id
         ORDER BY orders.created_at DESC`
      ).all()
    : db.prepare(
        `SELECT orders.*, users.name AS client_name, users.email AS client_email
         FROM orders
         JOIN users ON users.id = orders.client_id
         WHERE orders.client_id = ?
         ORDER BY orders.created_at DESC`
      ).all(req.user.id);

  res.json(orders);
});

router.get('/:id', (req, res) => {
  const orderId = Number(req.params.id);
  const order = db.prepare(
    `SELECT orders.*, users.name AS client_name, users.email AS client_email, users.phone AS client_phone
     FROM orders
     JOIN users ON users.id = orders.client_id
     WHERE orders.id = ?`
  ).get(orderId);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  if (req.user.role !== 'admin' && order.client_id !== req.user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }

  res.json(order);
});

router.post('/', requireAdmin, (req, res) => {
  const { clientId, title, description, measurements, dueDate, notes } = req.body;

  if (!clientId || !title) {
    return res.status(400).json({ message: 'Client and title are required' });
  }

  const client = db.prepare('SELECT id FROM users WHERE id = ? AND role = ?').get(clientId, 'client');
  if (!client) {
    return res.status(400).json({ message: 'Invalid client' });
  }

  let normalizedMeasurements = null;
  try {
    normalizedMeasurements = normalizeMeasurements(measurements);
  } catch {
    return res.status(400).json({ message: 'Measurements must be valid JSON' });
  }

  const result = db.prepare(
    `INSERT INTO orders (client_id, title, description, measurements, due_date, notes)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(clientId, title, description || null, normalizedMeasurements, dueDate || null, notes || null);

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json(order);
});

router.patch('/:id/status', requireAdmin, async (req, res) => {
  const { status } = req.body;
  const orderId = Number(req.params.id);

  if (!allowedStatuses.includes(status)) {
    return res.status(400).json({ message: 'Invalid status' });
  }

  const order = db.prepare(
    `SELECT orders.*, users.name AS client_name, users.email AS client_email
     FROM orders
     JOIN users ON users.id = orders.client_id
     WHERE orders.id = ?`
  ).get(orderId);

  if (!order) {
    return res.status(404).json({ message: 'Order not found' });
  }

  db.prepare('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, orderId);

  if (status === 'Ready') {
    try {
      await sendReadyNotification({
        to: order.client_email,
        clientName: order.client_name,
        orderTitle: order.title,
        orderId: order.id
      });
    } catch (error) {
      console.error('Email notification failed:', error.message);
    }
  }

  res.json({ message: 'Status updated' });
});

export default router;
