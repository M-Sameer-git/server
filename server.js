const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

const { config } = require("dotenv");

// Load environment variables
const envResult = dotenv.config();
if (envResult.error) {
  console.error('❌ Error loading .env file:', envResult.error.message);
  process.exit(1);
}

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());

// Routes
app.use('/', require('./routes/userRouter'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));

