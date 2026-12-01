import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';
import { DemoBooking } from './models/DemoBooking.js';
import { Subscriber } from './models/Subscriber.js';
import { User } from './models/User.js';
import { SupportTicket } from './models/SupportTicket.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;
const IS_PROD = process.env.NODE_ENV === 'production';
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/welcome_webinar';
const JWT_SECRET = process.env.JWT_SECRET || 'welcome_secret_jwt_key_2024';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

if (IS_PROD) {
  if (!process.env.MONGODB_URI) {
    console.warn('⚠️ MONGODB_URI is not set in production environment!');
  }
  if (!process.env.JWT_SECRET) {
    console.warn('⚠️ JWT_SECRET is using the fallback default. Set JWT_SECRET in your host environment!');
  }
}

app.set('trust proxy', 1);

// Initialize Socket.io
const io = new Server(server, {
  cors: {
    origin: CORS_ORIGIN,
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

// ==========================================
// 1. Connect to MongoDB (Cloud in Prod, Local Auto-Launch in Dev)
// ==========================================
let isDbConnected = false;
let isConnecting = false;
let hasAttemptedAutoStart = false;
let retryTimer = null;

function isLocalMongoUri(uri) {
  return uri.includes('127.0.0.1') || uri.includes('localhost');
}

function attemptAutoStartMongod() {
  if (IS_PROD || process.platform !== 'win32' || !isLocalMongoUri(MONGODB_URI) || hasAttemptedAutoStart) {
    return;
  }
  hasAttemptedAutoStart = true;

  const possiblePaths = [
    'C:\\Program Files\\MongoDB\\Server\\8.2\\bin\\mongod.exe',
    'C:\\Program Files\\MongoDB\\Server\\8.0\\bin\\mongod.exe',
    'C:\\Program Files\\MongoDB\\Server\\7.0\\bin\\mongod.exe',
  ];

  const dbPath = path.resolve(__dirname, 'data/db');
  if (!fs.existsSync(dbPath)) {
    fs.mkdirSync(dbPath, { recursive: true });
  }

  for (const exePath of possiblePaths) {
    if (fs.existsSync(exePath)) {
      try {
        console.log(`🚀 Attempting to auto-start local MongoDB daemon (${exePath})...`);
        const child = spawn(exePath, ['--dbpath', dbPath, '--port', '27017'], {
          detached: true,
          stdio: 'ignore',
        });
        child.unref();
        break;
      } catch (e) {
        console.warn('⚠️ Auto-start mongod note:', e.message);
      }
    }
  }
}

function scheduleReconnect() {
  if (retryTimer) return;
  retryTimer = setTimeout(() => {
    retryTimer = null;
    connectDB();
  }, 5000);
}

mongoose.connection.on('connected', () => {
  isDbConnected = true;
  console.log('🍃 Mongoose connected to MongoDB');
});

mongoose.connection.on('disconnected', () => {
  isDbConnected = false;
  console.warn('⚠️ MongoDB disconnected. Retrying in 5s...');
  scheduleReconnect();
});

async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    isDbConnected = true;
    return;
  }
  if (isConnecting) return;
  isConnecting = true;

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    isDbConnected = true;
    console.log('🍃 Connected to MongoDB successfully');
  } catch (err) {
    isDbConnected = false;
    console.warn(`⚠️ MongoDB not reachable (${err.message}). Retrying in 5s...`);
    attemptAutoStartMongod();
    scheduleReconnect();
  } finally {
    isConnecting = false;
  }
}

connectDB();

// Fallbacks for memory mode
const memoryUsers = [];
const memoryTickets = [];

// ==========================================
// 2. Real-Time Shared State (WebSockets)
// ==========================================
let activeAttendees = 1420;

let livePollOptions = [
  { label: 'Meh', votes: 1 },
  { label: 'Okay', votes: 3 },
  { label: 'Pretty good', votes: 9 },
  { label: 'Great', votes: 7 },
  { label: 'Best day ever!', votes: 22 },
];

let qaVotesTotal = 3;

function getCalculatedPolls() {
  const total = livePollOptions.reduce((sum, opt) => sum + opt.votes, 0) || 1;
  return livePollOptions.map(opt => ({
    label: opt.label,
    votes: opt.votes,
    pct: Math.round((opt.votes / total) * 100)
  }));
}

io.on('connection', (socket) => {
  activeAttendees += 1;
  socket.emit('initial:state', {
    activeAttendees,
    poll: getCalculatedPolls(),
    qaVotes: qaVotesTotal,
  });
  io.emit('attendees:update', activeAttendees);

  socket.on('poll:vote', (index) => {
    if (index >= 0 && index < livePollOptions.length) {
      livePollOptions[index].votes += 1;
      io.emit('poll:update', getCalculatedPolls());
    }
  });

  socket.on('reaction:send', (emoji) => {
    io.emit('reaction:broadcast', { emoji, id: Math.random(), timestamp: Date.now() });
  });

  socket.on('qa:upvote', (delta) => {
    qaVotesTotal = Math.max(0, qaVotesTotal + (delta || 1));
    io.emit('qa:update', qaVotesTotal);
  });

  socket.on('disconnect', () => {
    activeAttendees = Math.max(1420, activeAttendees - 1);
    io.emit('attendees:update', activeAttendees);
  });
});

// Helper: Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, JWT_SECRET, { expiresIn: '30d' });
};

// ==========================================
// 3. Authentication Routes (POST /api/auth/register, POST /api/auth/login)
// ==========================================
app.post('/api/auth/register', async (req, res) => {
  const { name, email, password, company } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ success: false, error: 'Please provide all required fields' });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();

    if (isDbConnected) {
      const userExists = await User.findOne({ email: normalizedEmail });
      if (userExists) {
        return res.status(400).json({ success: false, error: 'User with this email already exists' });
      }

      const user = await User.create({
        name,
        email: normalizedEmail,
        password,
        company: company || '',
      });

      return res.status(201).json({
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          company: user.company,
          role: user.role,
        },
        token: generateToken(user._id),
        message: 'Account created successfully! Welcome aboard.',
      });
    }

    if (IS_PROD) {
      return res.status(503).json({ success: false, error: 'Database connection unavailable. Please try again shortly.' });
    }

    // Memory Fallback (dev only)
    const fallbackUser = { id: `user_${Date.now()}`, name, email: normalizedEmail, company: company || '' };
    memoryUsers.push(fallbackUser);
    return res.status(201).json({ success: true, user: fallbackUser, token: 'dev_fallback_token' });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ success: false, error: 'Please enter email and password' });
  }

  try {
    const normalizedEmail = email.trim().toLowerCase();

    if (isDbConnected) {
      const user = await User.findOne({ email: normalizedEmail });
      if (!user) {
        return res.status(401).json({ success: false, error: 'Invalid email or password' });
      }

      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({ success: false, error: 'Invalid email or password' });
      }

      return res.json({
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          company: user.company,
          role: user.role,
        },
        token: generateToken(user._id),
        message: `Welcome back, ${user.name}!`,
      });
    }

    if (IS_PROD) {
      return res.status(503).json({ success: false, error: 'Database connection unavailable. Please try again shortly.' });
    }

    // Memory Fallback (dev only)
    return res.json({
      success: true,
      user: { name: 'Demo Host', email: normalizedEmail },
      token: 'dev_fallback_token'
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 4. Support Ticket Routes (POST /api/support, GET /api/support)
// ==========================================
app.post('/api/support', async (req, res) => {
  const { name, email, category, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required to submit a ticket.' });
  }

  try {
    if (isDbConnected) {
      const ticket = await SupportTicket.create({
        name,
        email,
        category: category || 'General Support',
        subject,
        message,
      });

      console.log(`🎫 [Support] New Ticket #${ticket._id}: ${ticket.subject} from ${ticket.email}`);

      return res.status(201).json({
        success: true,
        message: 'Your support ticket has been received. Our team typically replies within 2 hours.',
        ticket,
      });
    }

    const fallbackTicket = { id: `ticket_${Date.now()}`, name, email, subject, message };
    memoryTickets.push(fallbackTicket);
    return res.status(201).json({ success: true, ticket: fallbackTicket });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.get('/api/support', async (req, res) => {
  try {
    if (isDbConnected) {
      const tickets = await SupportTicket.find().sort({ createdAt: -1 });
      return res.json({ count: tickets.length, tickets });
    }
    return res.json({ count: memoryTickets.length, tickets: memoryTickets });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// ==========================================
// 5. Existing Demo & Newsletter Endpoints
// ==========================================
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    environment: IS_PROD ? 'production' : 'development',
    websockets: 'Socket.io Active ⚡',
    database: isDbConnected ? 'MongoDB Connected 🍃' : 'In-Memory Mode',
    activeAttendees,
    timestamp: new Date().toISOString()
  });
});

app.get('/api/stats', (req, res) => {
  res.json({
    attendanceRate: 66,
    pipelineGenerated: '$1.7M',
    engagementIncrease: '87%',
    conversionRate: '58%',
    activeAttendees
  });
});

app.get('/api/submissions', async (req, res) => {
  try {
    if (isDbConnected) {
      const demos = await DemoBooking.find().sort({ createdAt: -1 });
      const subscribers = await Subscriber.find().sort({ subscribedAt: -1 });
      const users = await User.find().select('-password').sort({ createdAt: -1 });
      const tickets = await SupportTicket.find().sort({ createdAt: -1 });
      return res.json({
        database: 'MongoDB',
        totalDemos: demos.length,
        totalSubscribers: subscribers.length,
        totalUsers: users.length,
        totalTickets: tickets.length,
        demos,
        subscribers,
        users,
        tickets,
      });
    }

    return res.json({
      database: 'Memory Fallback',
      totalDemos: 0,
      totalSubscribers: 0,
      demos: [],
      subscribers: []
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

app.post('/api/demo', async (req, res) => {
  const { name, email, company, attendees } = req.body;
  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'Name and Work Email are required fields.' });
  }
  try {
    if (isDbConnected) {
      const booking = await DemoBooking.create({ name, email, company, attendees });
      return res.status(201).json({ success: true, booking });
    }
    return res.status(201).json({ success: true, booking: { name, email } });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

app.post('/api/newsletter', async (req, res) => {
  const { firstName, email } = req.body;
  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, error: 'Please provide a valid email address.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  try {
    if (isDbConnected) {
      const existing = await Subscriber.findOne({ email: normalizedEmail });
      if (existing) return res.status(200).json({ success: true, subscriber: existing });
      const subscriber = await Subscriber.create({ firstName: firstName || '', email: normalizedEmail });
      return res.status(201).json({ success: true, subscriber });
    }
    return res.status(201).json({ success: true, subscriber: { email: normalizedEmail } });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

// ==========================================
// 6. Serve Frontend Build (All-in-One Production Mode)
// ==========================================
const distPath = path.resolve(__dirname, '../dist');
if (fs.existsSync(distPath)) {
  app.use(express.static(distPath));

  // SPA fallback for React Router routes (Express 5 wildcard syntax)
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/socket.io')) {
      return next();
    }
    return res.sendFile(path.join(distPath, 'index.html'));
  });
  console.log('📦 Serving production frontend from:', distPath);
}

// Start Server
server.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on port ${PORT} (${IS_PROD ? 'production' : 'development'})`);
  console.log(`⚡ Socket.io enabled on port ${PORT}`);
});

// Graceful Shutdown for Render / PaaS redeploys
const shutdown = async () => {
  console.log('🛑 Shutting down gracefully...');
  try {
    await mongoose.connection.close();
  } catch (err) {
    console.warn('Error closing MongoDB connection:', err.message);
  }
  server.close(() => {
    process.exit(0);
  });
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
