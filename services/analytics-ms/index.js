const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const Redis = require('ioredis');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, { cors: { origin: "*" } });
const redis = new Redis(process.env.REDIS_URL || 'redis://redis:6379');

const metricSchema = new mongoose.Schema({
    type: String,
    value: Number,
    timestamp: { type: Date, default: Date.now }
});
const Metric = mongoose.model('Metric', metricSchema);

io.on('connection', (socket) => {
    console.log('Analytics collector connected');

    // Real-time metrics broadcast
    setInterval(async () => {
        const activeUsers = await redis.get('active_users') || 0;
        socket.emit('metrics-update', { activeUsers, timestamp: new Date() });
    }, 5000);
});

const PORT = 5006;
server.listen(PORT, () => console.log(`Analytics Service running on port ${PORT}`));
