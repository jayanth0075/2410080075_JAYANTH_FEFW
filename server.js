const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/internship-db';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
.then(() => {
  console.log('✓ MongoDB connected successfully');
})
.catch((err) => {
  console.warn('⚠ MongoDB connection error. Using demo mode.');
  console.warn('   To use database: Install MongoDB or use MongoDB Atlas');
  console.warn('   For now, data will be stored in memory (server restart = data loss)');
});

// Routes
const internshipRoutes = require('./routes/internships');
app.use('/api', internshipRoutes);

// Home route - serve the main page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

// Manage page route
app.get('/manage', (req, res) => {
  res.sendFile(__dirname + '/public/manage.html');
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: err.message
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║  Internship Management System Started  ║
║  Server running on: http://localhost:${PORT}  ║
╚════════════════════════════════════════╝
  `);
  console.log('📌 Insert Internship: http://localhost:' + PORT);
  console.log('📌 Manage Internship: http://localhost:' + PORT + '/manage');
  console.log('📌 API Base URL: http://localhost:' + PORT + '/api');
});
