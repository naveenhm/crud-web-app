const express = require('express');
const path = require('path');
const db = require('./db/index');
const crudRoutes = require('./routes/crud');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Connect to the PostgreSQL database
// db.connectDB(); // <-- Remove or comment out this line

// Use CRUD routes
app.use('/api', crudRoutes);

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});