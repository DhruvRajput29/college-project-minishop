// backend/server.js
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const productRoutes = require('./routes/productroute');

dotenv.config();     // Load variables from .env into process.env
connectDB();          // Connect to MongoDB

const app = express();

// Middleware
app.use(cors());              // Allow requests from our React frontend (different origin)
app.use(express.json());      // Parse incoming JSON request bodies into req.body

// Routes
app.use('/api/products', productRoutes);

// Simple health-check route
app.get('/', (req, res) => {
  res.send('MiniShop API is running 🚀');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});