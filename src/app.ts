import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';

import { env } from './config/env.js';

export const app = express();

app.use(helmet());

app.use(
    cors({
        origin:[env.CLIENT_URL],
        credentials: true,
    }),
);

app.use(express.json({ limit: '10kb' }));

app.use(express.urlencoded({ extended: true, limit: '10kb' }));

app.use(
    rateLimit({
        windowMs: 15 * 60 * 1000,
        limit: 100,
        standardHeaders: 'draft-8',
        legacyHeaders: false,
    }),
);

app.get('/api/health', (_req, res) => {
    res.status(200).json({
        success: true,
        message: 'Library Management API is running',
    });
});

app.use((_req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
    });
});
