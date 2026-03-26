// Experiment 19 - PostLab: Real-Time Notifications + Room Chat
const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

const rooms = {};

io.on('connection', (socket) => {
  socket.on('joinRoom', ({ username, room }) => {
    socket.username = username;
    socket.room = room;
    socket.join(room);
    if (!rooms[room]) rooms[room] = [];
    rooms[room].push(username);

    io.to(room).emit('roomMessage', { type: 'system', text: `${username} joined ${room}`, time: new Date().toISOString() });
    io.to(room).emit('roomUsers', rooms[room]);
  });

  socket.on('roomMessage', (data) => {
    const msg = { ...data, time: new Date().toISOString() };
    io.to(socket.room).emit('roomMessage', msg);
  });

  socket.on('disconnect', () => {
    if (socket.room && rooms[socket.room]) {
      rooms[socket.room] = rooms[socket.room].filter(u => u !== socket.username);
      io.to(socket.room).emit('roomUsers', rooms[socket.room]);
      io.to(socket.room).emit('roomMessage', { type: 'system', text: `${socket.username} left`, time: new Date().toISOString() });
    }
  });
});

server.listen(5000, () => console.log('Room chat server on port 5000'));
