const mongoose = require('mongoose');

const gigSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, required: true },
    deadline: Date,
    category: String,
    skillsRequired: [String],
    client: { type: String, required: true }, // Store userId as string for decoupling
    status: { type: String, enum: ['open', 'in-progress', 'completed', 'cancelled'], default: 'open' },
    bids: [{
        developer: String,
        amount: Number,
        proposal: String,
        createdAt: { type: Date, default: Date.now }
    }],
    embedding: [Number], // Vector for Gemini skill matching
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Gig', gigSchema);
