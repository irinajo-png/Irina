import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { db, initializeDatabase } from './db.js';

dotenv.config();
initializeDatabase();

const email = process.env.ADMIN_EMAIL;
const password = process.env.ADMIN_PASSWORD;

if (!email || !password) {
  console.error('ADMIN_EMAIL and ADMIN_PASSWORD are required to seed the admin account.');
  process.exit(1);
}

const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);

if (!existing) {
  const hash = bcrypt.hashSync(password, 10);
  db.prepare(
    'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)'
  ).run('Atelier Owner', email, hash, null, 'admin');
  console.log('Admin account seeded.');
} else {
  console.log('Admin account already exists.');
}
