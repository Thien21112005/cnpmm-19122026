const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const healthRoutes = require('./routes/health.routes');
const centerRoutes = require('./routes/center.routes');
const courseRoutes = require('./routes/course.routes');
const { notFoundHandler, errorHandler } = require('./middlewares/error.middleware');

const app = express();

app.disable('x-powered-by');
app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || '*',
  })
);
app.use(express.json({ limit: '10kb' }));

app.use('/health', healthRoutes);
app.use('/api/center', centerRoutes);
app.use('/api/courses', courseRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
