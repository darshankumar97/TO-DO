const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const auth = require('./middleware/auth');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';

app.get('/', (req, res) => res.json({ status: 'ok' }));

// register
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Missing fields' });
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) return res.status(400).json({ error: 'Email already exists' });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({ data: { name, email, passwordHash } });
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

// login
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, user: { id: user.id, email: user.email, name: user.name } });
});

// get profile
app.get('/api/profile', auth, async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) return res.status(404).json({ error: 'Not found' });
  res.json({ id: user.id, name: user.name, email: user.email });
});

// update profile
app.put('/api/profile', auth, async (req, res) => {
  const { name } = req.body;
  const user = await prisma.user.update({ where: { id: req.userId }, data: { name } });
  res.json({ id: user.id, name: user.name, email: user.email });
});

// tasks CRUD
app.post('/api/tasks', auth, async (req, res) => {
  const { title, description } = req.body;
  const task = await prisma.task.create({ data: { title, description, userId: req.userId } });
  res.json(task);
});

app.get('/api/tasks', auth, async (req, res) => {
  const { q, completed } = req.query;
  const where = { userId: req.userId };
  if (q) where.OR = [ { title: { contains: q } }, { description: { contains: q } } ];
  if (typeof completed !== 'undefined') where.completed = completed === 'true';
  const tasks = await prisma.task.findMany({ where, orderBy: { createdAt: 'desc' } });
  res.json(tasks);
});

app.get('/api/tasks/:id', auth, async (req, res) => {
  const { id } = req.params;
  const task = await prisma.task.findUnique({ where: { id: Number(id) } });
  if (!task || task.userId !== req.userId) return res.status(404).json({ error: 'Not found' });
  res.json(task);
});

app.put('/api/tasks/:id', auth, async (req, res) => {
  const { id } = req.params;
  const { title, description, completed } = req.body;
  const t = await prisma.task.findUnique({ where: { id: Number(id) } });
  if (!t || t.userId !== req.userId) return res.status(404).json({ error: 'Not found' });
  const updated = await prisma.task.update({ where: { id: Number(id) }, data: { title, description, completed } });
  res.json(updated);
});

app.delete('/api/tasks/:id', auth, async (req, res) => {
  const { id } = req.params;
  const t = await prisma.task.findUnique({ where: { id: Number(id) } });
  if (!t || t.userId !== req.userId) return res.status(404).json({ error: 'Not found' });
  await prisma.task.delete({ where: { id: Number(id) } });
  res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Server started on http://localhost:${PORT}`));
