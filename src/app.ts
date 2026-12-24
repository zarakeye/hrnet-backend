// Fichier: src/app.ts
import express, { Request, Response, NextFunction } from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morganMiddleware from './middlewares/morgan.middleware';
import errorMiddleware from './middlewares/error.middleware';
import authRoutes from './routes/auth.route';
import userRoutes from './routes/user.route';
import employeeRoutes from './routes/employee.route';
import morgan from 'morgan';
import cors from 'cors';
import prisma from './prisma/client';
// import rateLimit from 'express-rate-limit';
import cacheRoutes from './routes/cache.route';
import { cacheRepository } from './repositories/cache.repository';
import { requestLogger } from './middlewares/logger.middleware';

const app = express();

app.use(cors({
  origin: [
    'https://h-rnet-flame.vercel.app',
    'http://localhost:5173'
  ],
  credentials: true,
  optionsSuccessStatus: 200
}));

console.log('Node environment:', process.env.NODE_ENV);


app.use(morgan('dev'));

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// 🚫 Désactive le cache navigateur pour les routes API
app.use((_, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

app.use(morganMiddleware);

app.use((req, res, next) => {
  console.log('Origin:', req.headers.origin);
  next();
});
app.use(requestLogger);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/cache', cacheRoutes);
app.use('/api/employees', employeeRoutes);
app.get('/api/health', async (req, res) => {
  try {
    // Requête ultra-rapide pour vérifier la connexion
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'active', timestamp: new Date() });
  } catch (error) {
    res.status(503).json({ status: 'waking', error: 'Database is starting' });
  }
  // return res.status(200).json({ status: 'ok' });
});

// Limitation de taux
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 100,
//   message: 'Too many requests from this IP, please try again later.',
// });
// app.use('/api/cache', /*limiter*/);

// Nettoyage périodique des données expirées
setInterval(() => {
  cacheRepository.cleanupExpired().catch(console.error);
}, 60 * 60 * 1000); // Toutes les heures

// Gestion des erreurs
// app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
//   console.error('Unhandled error:', err);
//   res.status(500).json({ error: 'Internal server error' });
// });

// // Route 404
// app.use('*', (req, res) => {
//   res.status(404).json({ error: 'Route not found' });
// });

// Dans app.ts ou un fichier de middleware dédié
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled error:', err);

  // Renvoyer une réponse JSON même pour les erreurs non gérées
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    timestampUnix: Date.now()
  });
});

app.get('/', (_, res) => {
  res.send('✅ API Backend opérationnelle');
});

app.use(errorMiddleware);

export default app;