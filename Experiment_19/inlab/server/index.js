// Experiment 19 - InLab: Real-Time Chat with Socket.io
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const messages = [];
let connectedUsers = 0;

io.on('connection', (socket) => {
  connectedUsers++;
  console.log(`User connected: ${socket.id} (Total: ${connectedUsers})`);

  socket.emit('history', messages.slice(-20));
  io.emit('userCount', connectedUsers);

  socket.on('join', (username) => {
    socket.username = username;
    io.emit('message', { type: 'system', text: `${username} joined the chat`, time: new Date().toISOString() });
  });

  socket.on('message', (data) => {
    const msg = { ...data, time: new Date().toISOString(), id: Date.now() };
    messages.push(msg);
    io.emit('message', msg);
  });

  socket.on('typing', (username) => {
    socket.broadcast.emit('typing', username);
  });

  socket.on('disconnect', () => {
    connectedUsers--;
    if (socket.username) {
      io.emit('message', { type: 'system', text: `${socket.username} left the chat`, time: new Date().toISOString() });
    }
    io.emit('userCount', connectedUsers);
  });
});

server.listen(5000, () => console.log('Socket.io server on port 5000'));
