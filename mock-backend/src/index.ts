import express, { Request, Response } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(bodyParser.json());

// In-memory data stores
const users: any[] = [
  {
    email: 'user@demo.com',
    password: 'password',
    name: 'Demo User',
    active: true,
    pro: false,
    orgId: null,
    subscription: {
      plan: 'Premium',
      status: 'Active',
      expires: '2025-12-31',
    },
    phone: '1234567890',
    address: '123 Main St',
    postcode: '12345',
    invoices: [
      { id: 'inv1', amount: 29.99, date: '2025-07-01', paid: true },
      { id: 'inv2', amount: 29.99, date: '2025-08-01', paid: false },
    ],
    emotionalThermometer: 3,
    tests: [],
    favorites: [],
    settings: {
      notifications: true,
      twoFA: false,
    },
    locked: false,
    failedLogins: 0,
  },
];
const sessions: Record<string, string> = {};
const tests: any[] = [];
const registrationDrafts: any[] = [];

// Health check
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok' });
});

// Auth endpoints
app.post('/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email);
  if (!user || user.password !== password) {
    if (user) {
      user.failedLogins = (user.failedLogins || 0) + 1;
      if (user.failedLogins > 4) user.locked = true;
    }
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  if (user.locked) return res.status(403).json({ error: 'Account locked' });
  if (!user.active) return res.json({ requiresActivation: true });
  const token = uuidv4();
  sessions[token] = user.email;
  res.json({ token, user: { email: user.email, name: user.name, pro: user.pro }, requires2FA: user.settings?.twoFA || false });
});

// Registration multi-step
app.post('/auth/register', (req: Request, res: Response) => {
  const { email, password, name, pro, orgId, step, draftId } = req.body;
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email already exists' });
  if (step === 1) {
    const draft = { id: uuidv4(), email, password };
    registrationDrafts.push(draft);
    return res.json({ draftId: draft.id });
  }
  if (step === 2) {
    const draft = registrationDrafts.find(d => d.id === draftId);
    if (draft) Object.assign(draft, { name, pro });
    return res.json({ draftId });
  }
  if (step === 3) {
    const draft = registrationDrafts.find(d => d.id === draftId);
    if (draft) Object.assign(draft, { subscription: { plan: 'Premium', voucher: null } });
    return res.json({ draftId });
  }
  if (step === 4 && pro) {
    const draft = registrationDrafts.find(d => d.id === draftId);
    if (draft) Object.assign(draft, { orgId });
    return res.json({ draftId });
  }
  // Finalize registration
  const draft = registrationDrafts.find(d => d.id === draftId);
  if (draft) {
    users.push({ ...draft, active: false, settings: { notifications: true, twoFA: false }, locked: false, failedLogins: 0 });
    return res.json({ success: true });
  }
  res.status(400).json({ error: 'Invalid registration flow' });
});

app.post('/auth/activate', (req: Request, res: Response) => {
  const { email, code } = req.body;
  const user = users.find(u => u.email === email);
  if (!user) return res.status(404).json({ error: 'User not found' });
  if (code !== '123456') return res.status(400).json({ error: 'Invalid code' });
  user.active = true;
  res.json({ success: true });
});

app.post('/auth/forgot-password', (req: Request, res: Response) => {
  const { email } = req.body;
  if (!users.find(u => u.email === email)) return res.status(404).json({ error: 'User not found' });
  res.json({ success: true });
});

app.get('/auth/me', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  res.json({ user });
});

// Test endpoints
app.post('/tests', (req: Request, res: Response) => {
  const { token, emotions, questions, behaviors, draft } = req.body;
  const email = sessions[token];
  if (!email) return res.status(401).json({ error: 'Invalid token' });
  const test = { id: uuidv4(), email, emotions, questions, behaviors, date: new Date(), draft: !!draft };
  tests.push(test);
  const user = users.find(u => u.email === email);
  if (user) user.tests.push(test);
  res.json({ success: true, test });
});

app.get('/tests', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  if (!email) return res.status(401).json({ error: 'Invalid token' });
  const user = users.find(u => u.email === email);
  res.json({ tests: user?.tests || [] });
});

app.get('/tests/:id', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  if (!email) return res.status(401).json({ error: 'Invalid token' });
  const test = tests.find(t => t.id === req.params.id && t.email === email);
  if (!test) return res.status(404).json({ error: 'Test not found' });
  res.json({ test });
});

app.post('/tests/:id/retake', (req: Request, res: Response) => {
  const token = req.body.token;
  const email = sessions[token];
  if (!email) return res.status(401).json({ error: 'Invalid token' });
  const test = tests.find(t => t.id === req.params.id && t.email === email);
  if (!test) return res.status(404).json({ error: 'Test not found' });
  const newTest = { ...test, id: uuidv4(), date: new Date() };
  tests.push(newTest);
  const user = users.find(u => u.email === email);
  if (user) user.tests.push(newTest);
  res.json({ success: true, test: newTest });
});

// Profile endpoints
app.get('/profile', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  res.json({ profile: user });
});

app.post('/profile', (req: Request, res: Response) => {
  const token = req.body.token;
  const email = sessions[token];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  Object.assign(user, req.body.profile);
  res.json({ success: true, profile: user });
});

app.post('/profile/password', (req: Request, res: Response) => {
  const { token, oldPassword, newPassword } = req.body;
  const email = sessions[token];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  if (user.password !== oldPassword) return res.status(400).json({ error: 'Incorrect old password' });
  user.password = newPassword;
  res.json({ success: true });
});

app.post('/profile/delete', (req: Request, res: Response) => {
  const { token } = req.body;
  const email = sessions[token];
  const idx = users.findIndex(u => u.email === email);
  if (idx === -1) return res.status(401).json({ error: 'Invalid token' });
  users.splice(idx, 1);
  res.json({ success: true });
});

// Emotional thermometer
app.get('/emotional-thermometer', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  res.json({ stage: user.emotionalThermometer });
});

app.post('/emotional-thermometer', (req: Request, res: Response) => {
  const { token, stage } = req.body;
  const email = sessions[token];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  user.emotionalThermometer = stage;
  res.json({ success: true });
});

// Invoices & subscriptions
app.get('/invoices', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  res.json({ invoices: user.invoices });
});

app.get('/subscription', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  res.json({ subscription: user.subscription });
});

app.post('/subscription/cancel', (req: Request, res: Response) => {
  const { token } = req.body;
  const email = sessions[token];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  user.subscription.status = 'Cancelled';
  res.json({ success: true });
});

app.post('/subscription/reactivate', (req: Request, res: Response) => {
  const { token } = req.body;
  const email = sessions[token];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  user.subscription.status = 'Active';
  res.json({ success: true });
});

// Settings
app.get('/settings', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  res.json({ settings: user.settings });
});

app.post('/settings', (req: Request, res: Response) => {
  const { token, settings } = req.body;
  const email = sessions[token];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  user.settings = settings;
  res.json({ success: true });
});

// Favorites & inspiration
app.get('/favorites', (req: Request, res: Response) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  const email = sessions[token || ''];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  res.json({ favorites: user.favorites });
});

app.post('/favorites', (req: Request, res: Response) => {
  const { token, item } = req.body;
  const email = sessions[token];
  const user = users.find(u => u.email === email);
  if (!user) return res.status(401).json({ error: 'Invalid token' });
  user.favorites.push(item);
  res.json({ success: true });
});

// Offline & sync
app.post('/sync', (req: Request, res: Response) => {
  // Accepts queued requests, returns success
  res.json({ success: true });
});

// Deep links
app.get('/deeplink/:type', (req: Request, res: Response) => {
  // type: activation, payment, shared-test
  res.json({ success: true, type: req.params.type });
});

// Admin & professional features (mock)
app.get('/admin/clients', (req: Request, res: Response) => {
  // Return mock client list
  res.json({ clients: [{ email: 'client@demo.com', name: 'Client Demo', tests: [] }] });
});

app.get('/admin/dashboard', (req: Request, res: Response) => {
  // Return mock dashboard data
  res.json({ insights: { totalUsers: users.length, totalTests: tests.length } });
});

import os from 'os';
function getLocalIp() {
  const interfaces = os.networkInterfaces();
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]!) {
      if (iface.family === 'IPv4' && !iface.internal) {
        return iface.address;
      }
    }
  }
  return 'localhost';
}

app.listen(PORT, () => {
  const ip = getLocalIp();
  console.log(`Mock backend running on http://${ip}:${PORT}`);
});
