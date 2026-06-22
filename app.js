require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const app = express();

// Connect to Database
connectDB();

// Middleware
app.use(express.urlencoded({ extended: true })); // Parses form data
app.use(express.json());
app.use(express.static('public')); 

// View Engine
app.set('view engine', 'ejs');

// Routes
const mobileRoutes = require('./routes/index');
app.use('/', mobileRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});