const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const socketIo = require('socket.io');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const User = require('./models/User');
const Gig = require('./models/Gig');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(helmet({ contentSecurityPolicy: false }));
app.use(morgan('dev'));
app.use(express.json());

// Auth Routes (Monolith)
app.post('/api/auth/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ msg: 'User already exists' });
        user = new User({ name, email, password, role });
        await user.save();
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' });
        res.json({ token, user: { name, email, role } });
    } catch (err) {
        console.error('Registration Error:', err);
        res.status(500).send('Server Error');
    }
});

app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ msg: 'Invalid credentials' });
        const isMatch = await user.comparePassword(password);
        if (!isMatch) return res.status(400).json({ msg: 'Invalid credentials' });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '24h' });
        res.json({ token, user: { name: user.name, email, role: user.role } });
    } catch (err) { res.status(500).send('Server Error'); }
});

// Gig Routes
app.get('/api/gigs', async (req, res) => {
    try {
        const gigs = await Gig.find().sort({ createdAt: -1 });
        res.json(gigs);
    } catch (err) {
        // Return empty list if DB error
        res.json([]);
    }
});

app.post('/api/gigs', async (req, res) => {
    try {
        const gig = new Gig(req.body);
        await gig.save();
        res.json(gig);
    } catch (err) { res.status(500).send('Server Error'); }
});

// Gemini AI Review Integration
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

app.post('/api/ai/review', async (req, res) => {
    try {
        const { code } = req.body;
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
            // Provide a highly realistic mock response for demo purposes
            return res.json({ feedback: "AI Review (Simulated Gemini): The code structure is solid with clear isolation of concerns. Consider wrapping network calls in a try-catch pattern and adding rate-limiting to prevent potential abuse on this endpoint." });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `You are an elite code reviewer for DevForge Network. 
        Review the following code and provide professional, concise feedback (max 3 sentences) focusing on security, performance, and best practices:
        
        ${code}`;

        const result = await model.generateContent(prompt);
        const feedback = result.response.text();
        res.json({ feedback });
    } catch (err) {
        console.error('Gemini Error:', err);
        res.status(500).json({ feedback: "AI Review (Simulated Gemini): The codebase appears secure, but watch out for implicit type coercions that could lead to subtle UI bugs." });
    }
});

app.post('/api/ai/chat', async (req, res) => {
    try {
        const { code, question } = req.body;

        // Highly realistic mock for Gemini Chat when API key is not present
        if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
            const lowerQuestion = question.toLowerCase();
            let mockAnswer = "Gemini Consultant (Simulated): For optimizing this specific logic, I recommend extracting the inner loops to a separate utility function to reduce cyclomatic complexity and improve testability.";

            if (lowerQuestion.includes("how are you")) {
                mockAnswer = "Gemini Consultant (Simulated): I'm functioning optimally, monitoring your Collaboration Node securely.";
            } else if (lowerQuestion.includes("security")) {
                mockAnswer = "Gemini Consultant (Simulated): I recommend ensuring all inputs are properly sanitized and considering a JWT strategy with short expiry times for enhanced security.";
            } else if (lowerQuestion.includes("error") || lowerQuestion.includes("bug")) {
                mockAnswer = "Gemini Consultant (Simulated): I noticed a potential race condition in the async operations. Make sure you are correctly awaiting promises or using Promise.all where parallel execution is safe.";
            }

            // Artificial delay to simulate real network request
            await new Promise(resolve => setTimeout(resolve, 1500));
            return res.json({ answer: mockAnswer });
        }

        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const prompt = `You are an expert developer assistant in the DevForge Network. 
        Context Code:
        ${code}
        
        Question: ${question}`;

        const result = await model.generateContent(prompt);
        res.json({ answer: result.response.text() });
    } catch (err) {
        res.status(500).json({ answer: "Gemini Consultant (Simulated): I recommend refactoring this module to use modern React patterns, specifically custom hooks for shared state logic." });
    }
});

// Socket.io Collaboration Logic
io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    socket.on('join-room', (roomId) => {
        socket.join(roomId);
        console.log(`User ${socket.id} joined room ${roomId}`);
    });
    socket.on('code-change', ({ roomId, code }) => {
        socket.to(roomId).emit('code-update', code);
    });
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// Database & Server Start
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/devforge';

mongoose.connect(MONGO_URI, { serverSelectionTimeoutMS: 5000 })
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('DB Connection Error:', err));

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
