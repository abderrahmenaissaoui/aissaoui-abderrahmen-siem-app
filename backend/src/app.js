const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
<<<<<<< HEAD
const swaggerSpec = require('./swagger');
const alertsRouter = require('./routes/alerts.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.use('/api/alerts', alertsRouter);
=======
const swaggerSpec = require('./config/swagger');
const alertsRoutes = require('./routes/alerts.routes');
const logsRoutes = require('./routes/logs.routes');
const analysisRoutes = require('./routes/analysis.routes');
const statsRoutes = require('./routes/stats.routes');

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:4200',
  })
);
app.use(express.json());

/**
 * @openapi
 * /api/health:
 *   get:
 *     summary: Health check
 *     description: Returns the API status so clients and monitors know the server is running.
 *     responses:
 *       200:
 *         description: Server is healthy.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: ok
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/alerts', alertsRoutes);
app.use('/api/logs', logsRoutes);
app.use('/api/analysis', analysisRoutes);
app.use('/api/stats', statsRoutes);
app.use('/swagger', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
>>>>>>> us6

module.exports = app;
