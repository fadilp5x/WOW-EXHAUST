import cookieParser from 'cookie-parser';
import express from 'express';
import { initDatabase } from '../src/server/database/mongo.ts';
import { createApiRouter } from '../src/server/routes/api.ts';

// Serverless entry point for Vercel: the same Express app server.ts builds,
// exported as a handler instead of app.listen. Static frontend files are
// served by Vercel from the Vite build output (dist), so no static
// middleware is needed here.
const app = express();
app.set('trust proxy', 1);

// Allow base64 image payload strictly on consented visual inspection; keep 256kb everywhere else
app.use('/api/visual-inspect', express.json({ limit: '6mb' }));
app.use(express.json({ limit: '256kb' }));
app.use(cookieParser());

app.use('/api', createApiRouter());

// Initialize MongoDB connection & TTL index in background so healthchecks never stall
void initDatabase();

export default app;
