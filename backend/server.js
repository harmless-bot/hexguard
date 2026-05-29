const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const encodeRouter = require('./routes/encode');
const decodeRouter = require('./routes/decode');
const analyzeRouter = require('./routes/analyze');
const simulateRouter = require('./routes/simulate');
const statsRouter = require('./routes/stats');

const app = express();
const PORT = process.env.PORT || 3001;

// Security & middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'operational',
    service: 'HexGuard Research API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// Routes
app.use('/api', encodeRouter);
app.use('/api', decodeRouter);
app.use('/api', analyzeRouter);
app.use('/api', simulateRouter);
app.use('/api', statsRouter);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found', path: req.path });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('[HexGuard API Error]', err.message);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

app.listen(PORT, () => {
  console.log(`\x1b[32m[HexGuard API] Server running on port ${PORT}\x1b[0m`);
  console.log(`\x1b[36m[HexGuard API] Health check: http://localhost:${PORT}/api/health\x1b[0m`);
});

module.exports = app;
