import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import authRoutes from './routes/auth.js';
import doctorRoutes from './routes/doctors.js';
import appointmentRoutes from './routes/appointments.js';
import hospitalRoutes from './routes/hospitals.js';
import chatRoutes from './routes/chat.js';
import adminRoutes from './routes/admin.js';
import notificationRoutes from './routes/notifications.js';

dotenv.config();

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 5000;

// Security & Parsing Middleware
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: '*', credentials: true }));
app.use(express.json());

// API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    app: 'MediConnect Backend API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/hospitals', hospitalRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);

// Real-Time Messaging via Socket.IO
const io = new Server(server, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});

io.on('connection', (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);

  socket.on('register-user', ({ userId, doctorId, role, name }) => {
    if (userId) socket.join(`user:${userId}`);
    if (doctorId) socket.join(`user:${doctorId}`);
    if (role) socket.join(`role:${role}`);
    socket.data.user = { userId, doctorId, role, name };
  });

  socket.on('join-room', (roomId) => {
    socket.join(roomId);
    console.log(`Socket ${socket.id} joined room: ${roomId}`);
  });

  socket.on('send-message', (data) => {
    // Broadcast to room
    io.to(data.roomId).emit('new-message', data.message);
  });

  socket.on('typing', ({ roomId, user }) => {
    socket.to(roomId).emit('user-typing', { user });
  });

  // Telecommunication / WebRTC Video & Audio Call Signaling
  socket.on('join-call-room', ({ roomId, user }) => {
    if (!roomId) return;
    socket.join(roomId);
    socket.to(roomId).emit('peer-joined', { socketId: socket.id, user });
  });

  socket.on('call-invite', (payload) => {
    const { roomId, targetId, targetName, caller, mode } = payload || {};
    if (roomId) socket.join(roomId);
    if (targetId) {
      io.to(`user:${targetId}`).emit('incoming-call', payload);
    }
    // Also notify matching user/name across tabs
    socket.broadcast.emit('incoming-call-broadcast', {
      roomId,
      targetId,
      targetName,
      caller,
      mode,
    });
  });

  socket.on('call-accept', ({ roomId, user }) => {
    if (!roomId) return;
    socket.join(roomId);
    socket.to(roomId).emit('call-accepted', { socketId: socket.id, user });
  });

  socket.on('call-reject', ({ roomId, user }) => {
    if (!roomId) return;
    socket.to(roomId).emit('call-rejected', { user });
  });

  socket.on('webrtc-offer', ({ roomId, offer }) => {
    if (!roomId) return;
    socket.to(roomId).emit('webrtc-offer', { offer, from: socket.id });
  });

  socket.on('webrtc-answer', ({ roomId, answer }) => {
    if (!roomId) return;
    socket.to(roomId).emit('webrtc-answer', { answer, from: socket.id });
  });

  socket.on('webrtc-ice-candidate', ({ roomId, candidate }) => {
    if (!roomId) return;
    socket.to(roomId).emit('webrtc-ice-candidate', { candidate, from: socket.id });
  });

  socket.on('end-call', ({ roomId, user }) => {
    if (!roomId) return;
    socket.to(roomId).emit('call-ended', { user });
    socket.leave(roomId);
  });

  socket.on('disconnect', () => {
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

// 404 Route Handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found.` });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    success: false,
    message: err.message || 'Internal server error.',
  });
});

server.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`🚀 MediConnect Backend Server listening on port ${PORT}`);
  console.log(`🔗 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`====================================================`);
});

export { app, server, io };

