# Sewing Atelier Agent Guide

## Goal
Build a sewing atelier web application with two roles: admin and client.

## Product Rules
- Admin is the atelier owner and is seeded, not publicly registered.
- Clients can register, log in, and track their own orders.
- Admin can create orders, update order status, and trigger an email notification when an order becomes Ready.
- Use SQLite for persistence.
- Use JavaScript across the stack.

## Stack
- Frontend: React, Vite, Tailwind CSS, React Router
- Backend: Node.js, Express
- Database: SQLite
- Auth: JWT in httpOnly cookies
- Email: Nodemailer with Gmail SMTP

## Implementation Priority
1. Backend foundation with auth, SQLite schema, and order endpoints.
2. Frontend routes for login, registration, admin dashboard, and client order tracking.
3. Email notification flow when an order changes to Ready.
4. UI polish and validation.

## Working Rules
- Keep changes small and focused.
- Prefer plain JavaScript modules over adding extra abstractions early.
- Do not expose admin registration in the public UI.
- Keep status values aligned with: Received, In Progress, Ready, Delivered.
- Store measurements as JSON text so the schema stays flexible.

## Current State
- Project scaffold is being created.
- Backend and frontend entry points should be added before expanding features.
