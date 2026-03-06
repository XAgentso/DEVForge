const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/devforge-auth';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Auth Microservice connected to MongoDB'))
    .catch(err => console.error('Auth DB Error:', err));

app.use('/api/auth', require('./routes/auth'));

app.listen(PORT, () => console.log(`Auth Service running on port ${PORT}`));
