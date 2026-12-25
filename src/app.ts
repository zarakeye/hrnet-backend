// Fichier: src/app.ts
import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import cors from 'cors';
import morganMiddleware from './middlewares/morgan.middleware';
import errorMiddleware from './middlewares/error.middleware';
import authRoutes from './routes/auth.route';
import employeeRoutes from './routes/employee.route';
import prisma from './prisma/client';
import config from './config/config';

const app = express();

// L'API tourne derrière un reverse proxy (Caddy) : l'adresse du client est dans X-Forwarded-For.
// Sans cela, la limite de débit verrait toutes les requêtes venir du proxy.
app.set('trust proxy', 1);

// Origines autorisées : PRODUCTION_ORIGIN et DEVELOPMENT_ORIGIN (voir config).
app.use(cors({
  origin: config.corsOrigins,
  credentials: true,
  optionsSuccessStatus: 200
}));

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Désactive le cache navigateur pour les routes API
app.use((_, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
});

app.use(morganMiddleware);

app.use('/api/auth', authRoutes);
app.use('/api/employees', employeeRoutes);

// Santé de l'API : répond seulement si la base répond.
app.get('/api/health', async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'active', timestamp: new Date() });
  } catch {
    res.status(503).json({ status: 'waking', error: 'Database is starting' });
  }
});

app.get('/', (_, res) => {
  res.send('✅ API Backend opérationnelle');
});

// Dernier middleware : toute erreur non traitée devient une réponse JSON.
app.use(errorMiddleware);

export default app;
