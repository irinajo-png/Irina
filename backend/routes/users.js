import { Router } from 'express';
import { db } from '../database/db.js';
import { requireAdmin, verifyToken } from '../middleware/auth.js';

const router = Router();

router.use(verifyToken, requireAdmin);

router.get('/clients', (req, res) => {
  const clients = db.prepare(
    `SELECT id, name, email, phone
     FROM users
     WHERE role = 'client'
     ORDER BY name ASC`
  ).all();

  res.json(clients);
});

export default router;
