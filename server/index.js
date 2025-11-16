import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import mongoose from 'mongoose';
import { rateLimiter } from './middleware/rateLimiter.js';
import { errorHandler } from './middleware/errorHandler.js';
import rewriteRoute from './routes/rewrite.js';
import chatRoute from './routes/chat.js';
import storyRoute from './routes/story.js';

// Capture unhandled errors.
process.on('unhandledRejection', (reason, promise) => {
  console.error('❌ Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
});

const app = express();
const PORT = process.env.PORT || 4000;

// Basic security headers
app.use(helmet());

// CORS for dev client
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin: clientOrigin, credentials: true }));

// JSON body parsing with sane limit
app.use(express.json({ limit: '1mb' }));

// Rate limiting
app.use('/api', rateLimiter);

// Health check
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// Routes
app.use('/api/rewrite', rewriteRoute);
app.use('/api/chat', chatRoute);
app.use('/api/story', storyRoute);

// Error handler
app.use(errorHandler);

// MongoDB connect (optional)
const mongoUri = process.env.MONGO_URI;
if (mongoUri) {
  mongoose
    .connect(mongoUri)
    .then(() => console.log('✓ MongoDB connected'))
    .catch((err) => console.warn('⚠ MongoDB connection failed (server will still run):', err.message));
} else {
  console.warn('⚠ MONGO_URI not set. Running without persistence.');
}

app.listen(PORT, () => {
  console.log(`✓ Server listening on http://localhost:${PORT}`);
});
