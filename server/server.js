import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

import connectDB from './config/db.js';
import mockDB from './config/mockDB.js';

import authRoutes from './routes/auth.routes.js';
import carRoutes from './routes/car.routes.js';
import contactRoutes from './routes/contact.routes.js';
import statsRoutes from './routes/stats.routes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middlewares
app.use(cors({
  origin: '*', // Allow all for demo purposes
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ensure upload folder exists and serve it statically
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}
app.use('/uploads', express.static(uploadDir));

// Route Mounts
app.use('/api/auth', authRoutes);
app.use('/api/cars', carRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/stats', statsRoutes);

// Health Check / Root Endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    database: global.isDBConnected ? 'MongoDB Atlas' : 'In-Memory Fallback State',
    time: new Date()
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled Error:', err.message);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  // Try connecting to MongoDB
  const dbConnected = await connectDB();
  global.isDBConnected = dbConnected;

  // If MongoDB fails or is missing, initialize mock DB
  if (!dbConnected) {
    await mockDB.init();
  }

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API URL: http://localhost:${PORT}/api`);
    console.log(`Database Mode: ${global.isDBConnected ? 'MongoDB Atlas' : 'In-Memory Mock State'}`);
  });
};

startServer();
