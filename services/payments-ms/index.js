const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();
const { ethers } = require('ethers');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY || "dummy_stripe_key");

const app = express();
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Stripe Payment Intent
app.post('/api/payments/stripe/create-intent', async (req, res) => {
    try {
        const { amount } = req.body;
        const paymentIntent = await stripe.paymentIntents.create({
            amount,
            currency: 'usd',
        });
        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        res.status(500).send('Stripe error');
    }
});

// Blockchain Escrow Logic (Ethers.js)
// In a real app, this would interact with a deployed smart contract
app.post('/api/payments/blockchain/create-escrow', async (req, res) => {
    try {
        const { gigId, amount, developerAddress } = req.body;
        // Mock blockchain escrow creation...
        res.json({ txHash: "0x" + Math.random().toString(16).slice(2, 66) });
    } catch (err) {
        res.status(500).send('Blockchain error');
    }
});

const PORT = 5004;
app.listen(PORT, () => console.log(`Payments Service running on port ${PORT}`));
