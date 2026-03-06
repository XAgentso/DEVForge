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

const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/devforge-gigs';

mongoose.connect(MONGO_URI)
    .then(() => console.log('Gigs Microservice connected to MongoDB'))
    .catch(err => console.error('Gigs DB Error:', err));

app.use('/api/gigs', require('./routes/gigs'));

app.listen(PORT, () => console.log(`Gigs Service running on port ${PORT}`));
