// ==============================================================================
// JAI GROUP – DIAGNOSTIC INTELLIGENCE PORTAL
// Backend API Server – Node.js / Express + MongoDB (Mongoose)
// ==============================================================================

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

import { connectDB, isConnected } from './config/database.js';
import companiesRouter    from './routes/companies.js';
import projectsRouter     from './routes/projects.js';
import productsRouter     from './routes/products.js';
import mappingsRouter     from './routes/mappings.js';
import activitiesRouter   from './routes/activities.js';
import followupsRouter    from './routes/followups.js';
import opportunitiesRouter from './routes/opportunities.js';
import documentsRouter    from './routes/documents.js';
import productInterestRouter from './routes/productInterest.js';
import dashboardRouter    from './routes/dashboard.js';
import metadataRouter     from './routes/metadata.js';
import authRouter         from './routes/auth.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 4000;

// ============================================================
// SECURITY & LOGGING
// ============================================================
app.use(helmet());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));

const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:3000')
  .split(',').map(o => o.trim());

app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
    callback(new Error(`CORS: Origin ${origin} not allowed`));
  },
  credentials: true,
}));

app.use(rateLimit({
  windowMs: 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please slow down.' },
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// ============================================================
// HEALTH CHECK
// ============================================================
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Jai Group Diagnostic Intelligence Portal API',
    version: '1.0.0',
    database: 'MongoDB',
    db_connected: isConnected(),
    timestamp: new Date().toISOString(),
  });
});

// ============================================================
// API ROUTES
// ============================================================
app.use('/api/auth',             authRouter);
app.use('/api/dashboard',        dashboardRouter);
app.use('/api/companies',        companiesRouter);
app.use('/api/projects',         projectsRouter);
app.use('/api/products',         productsRouter);
app.use('/api/mappings',         mappingsRouter);
app.use('/api/activities',       activitiesRouter);
app.use('/api/followups',        followupsRouter);
app.use('/api/opportunities',    opportunitiesRouter);
app.use('/api/documents',        documentsRouter);
app.use('/api/product-interest', productInterestRouter);
app.use('/api/metadata',         metadataRouter);

// ============================================================
// ERROR HANDLING
// ============================================================
app.use(notFound);
app.use(errorHandler);

// ============================================================
// START — connect MongoDB first, then listen
// ============================================================
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Jai Group Diagnostic API running on http://localhost:${PORT}`);
    console.log(`   Database: MongoDB (${process.env.MONGODB_URI || 'not configured'})`);
    console.log(`   Allowed origins: ${allowedOrigins.join(', ')}\n`);
  });
});

export default app;
