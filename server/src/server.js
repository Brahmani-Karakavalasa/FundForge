const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const { seedDemoData } = require('./utils/demoSeeder');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();

const app = express();

// Connect to Database
connectDB();

// Auto-seed Demo Data on Boot
seedDemoData();

// Core Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Base API Health Endpoint
app.get('/api/v1/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'ForgeFund AI API',
    timestamp: new Date().toISOString(),
    version: 'v1.0.0'
  });
});

// Routes Mounting
app.use('/api/v1/auth', require('./routes/authRoutes'));
app.use('/api/v1/startups', require('./routes/startupRoutes'));
app.use('/api/v1/requirements', require('./routes/requirementRoutes'));
app.use('/api/v1/investors', require('./routes/investorRoutes'));
app.use('/api/v1/applications', require('./routes/applicationRoutes'));
app.use('/api/v1/notifications', require('./routes/notificationRoutes'));
app.use('/api/v1/ai', require('./routes/aiRoutes'));
app.use('/api/v1/demo', require('./routes/demoRoutes'));

// Centralized Error Handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`[Server] ForgeFund AI Express Backend running on port ${PORT}`);
});
