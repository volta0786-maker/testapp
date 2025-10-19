const express = require('express');
const app = express();
const routes = require('./routes/index');
const errorHandler = require('./middleware/errorHandler');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', routes());

// Error handling middleware
app.use(errorHandler);

module.exports = app;