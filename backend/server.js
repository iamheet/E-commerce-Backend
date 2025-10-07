const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, 'models', '.env') });

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Use MONGO_URI from env or fallback to local DB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.get('/', (req, res) => res.send('Hello from the Backend Hi!'));
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err);
    process.exit(1);
  });

// export app for tests if needed
module.exports = app;
