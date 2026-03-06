const express = require('express');
const router = express.Router();
const Gig = require('../models/Gig');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy_key");

router.post('/create', async (req, res) => {
    try {
        const { title, description, budget, category, skillsRequired, client } = req.body;

        // Skill matching placeholder (In production, generate embeddings here)
        const embedding = Array.from({ length: 128 }, () => Math.random());

        const gig = new Gig({ title, description, budget, category, skillsRequired, client, embedding });
        await gig.save();
        res.json(gig);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

router.get('/', async (req, res) => {
    try {
        const gigs = await Gig.find().sort({ createdAt: -1 });
        res.json(gigs);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;
