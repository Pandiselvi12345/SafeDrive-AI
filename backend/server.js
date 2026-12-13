const app = require('./app');
const http = require('http');
const { Server } = require('socket.io');
const { seedAdmin } = require('./config/memoryStore');

const PORT = process.env.PORT || 5000;
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'] }
});

io.on('connection', (socket) => {
  console.log(`🔌 Client connected: ${socket.id}`);
  socket.on('disconnect', () => console.log(`❌ Client disconnected: ${socket.id}`));
});

app.set('io', io);

// Wait for seed to complete before accepting requests
seedAdmin().then(() => {
  server.listen(PORT, () => {
    console.log(`🚀 SafeDrive AI Server running on port ${PORT}`);
    console.log(`📡 Socket.IO ready`);
    console.log(`🌐 API: http://localhost:${PORT}/api/health`);
    console.log(`🔑 Login: admin@safedrive.ai / Admin@123`);
  });
});
