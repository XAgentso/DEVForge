const mongoose = require('mongoose');

const gigSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    budget: { type: Number, required: true },
    deadline: Date,
    category: String,
    skillsRequired: [String],
    client: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: { type: String, enum: ['open', 'in-progress', 'completed', 'cancelled'], default: 'open' },
    bids: [{
        developer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        amount: Number,
        proposal: String,
        createdAt: { type: Date, default: Date.now }
    }],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Gig', gigSchema);
