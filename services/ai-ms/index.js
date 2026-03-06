const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy_key");

app.post('/api/ai/review', async (req, res) => {
    try {
        const { code, language } = req.body;
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        const prompt = `Review the following ${language} code for professional standards, security, and performance. Provide actionable feedback:\n\n${code}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        res.json({ feedback: response.text() });
    } catch (err) {
        console.error(err);
        res.status(500).json({ feedback: "AI Review service temporarily unavailable." });
    }
});

const PORT = 5005;
app.listen(PORT, () => console.log(`AI Review Service running on port ${PORT}`));
