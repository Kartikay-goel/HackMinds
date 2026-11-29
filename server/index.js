require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const projectRoutes = require('./routes/projectRoutes');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

// 1. Middleware
app.use(cors({

    origin: process.env.CLIENT_URL,
    credentials: true
}
));
app.use(express.json());
app.use(cookieParser());

// 2. Connect to Database
connectDB();

// 3. Mount Routes
// This means every route in projectRoutes.js gets prefixed with '/api'
app.use('/api/auth',authRoutes);
app.use('/api/users',userRoutes);
app.use('/api', projectRoutes);


// 4. Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));