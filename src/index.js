require('dotenv').config(); // Load .env
const express = require('express');
const connectDB = require('./config/db');
const routes = require('./routes');
const errorHandler = require('./middleware/errorHandler'); // SET 8

const app = express(); // <-- Must come before app.use()

// Parse JSON
app.use(express.json());

// Connect MongoDB
connectDB();

// Public Routes
app.use('/', routes);                             // Home route
app.use('/api/auth', require('./routes/auth'));   // Auth (login/register)
app.use('/api/contact', require('./routes/contact')); // Contact form (SET 9)

// Protected Routes (SET 10)
app.use('/api/protected', require('./routes/protected'));

// Global Error Handler (SET 8)
app.use(errorHandler);

// Start Server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
