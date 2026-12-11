const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Mini SIEM API',
      version: '1.0.0',
      description: 'REST API for recording security logs and tracking alerts until resolved.',
    },
    servers: [
      {
        url: 'http://localhost:5000',
        description: 'Local development server',
      },
    ],
    components: {
      schemas: {
        Alert: {
          type: 'object',
          required: ['attackType', 'severity', 'ip', 'description'],
          properties: {
            id: { type: 'integer', example: 1 },
            attackType: {
              type: 'string',
              enum: ['Brute Force', 'SQL Injection', 'Suspicious Login'],
              example: 'Brute Force',
            },
            severity: {
              type: 'string',
              enum: ['low', 'medium', 'high', 'critical'],
              example: 'high',
            },
            status: {
              type: 'string',
              enum: ['open', 'investigating', 'resolved'],
              example: 'open',
            },
            ip: { type: 'string', example: '45.12.8.9' },
            timestamp: { type: 'string', example: '2026-10-24T10:01:05Z' },
            description: {
              type: 'string',
              example: 'Multiple failed login attempts on admin account',
            },
            notes: {
              type: 'array',
              items: { type: 'string' },
              example: ['IP flagged by firewall'],
            },
          },
        },
        AlertInput: {
          type: 'object',
          required: ['attackType', 'severity', 'ip', 'description'],
          properties: {
            attackType: {
              type: 'string',
              enum: ['Brute Force', 'SQL Injection', 'Suspicious Login'],
              example: 'SQL Injection',
            },
            severity: {
              type: 'string',
              enum: ['low', 'medium', 'high', 'critical'],
              example: 'critical',
            },
            status: {
              type: 'string',
              enum: ['open', 'investigating', 'resolved'],
              example: 'open',
            },
            ip: { type: 'string', example: '192.168.1.50' },
            timestamp: { type: 'string', example: '2026-10-24T11:30:00Z' },
            description: {
              type: 'string',
              example: 'Suspicious SQL payload in login form',
            },
            notes: {
              type: 'array',
              items: { type: 'string' },
              example: [],
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.js'],
};

module.exports = swaggerJsdoc(options);
