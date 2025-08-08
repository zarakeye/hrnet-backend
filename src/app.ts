// Fichier: src/app.ts
import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morganMiddleware from './middlewares/morgan.middleware';
import errorMiddleware from './middlewares/error.middleware';
import authRoutes from './routes/auth.route';
import userRoutes from './routes/user.route';
import employeeRoutes from './routes/employee.route';
import morgan from 'morgan';
import cors from 'cors';
import { startNeonKeepAlive } from './keepAlive';
import { PrismaClient } from '@prisma/client';

const app = express();

startNeonKeepAlive();

const prisma = new PrismaClient();

const allowedOrigins = process.env.NODE_ENV === 'development' ? [`${process.env.DEVELOPMENT_ORIGIN}`] : [`${process.env.PRODUCTION_ORIGIN}`];

app.use(cors({
  // origin: 'http://localhost:5173',
  origin: [
    'https://h-rnet-flame.vercel.app',
    'http://localhost:5173'
  ],
  credentials: true,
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

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/employees', employeeRoutes);
app.get('/api/health', async (req, res) => {
  try {
    // Requête ultra-rapide pour vérifier la connexion
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: 'active', timestamp: new Date() });
  } catch (error) {
    res.status(503).json({ status: 'waking', error: 'Database is starting' });
  }
});

app.get('/', (_, res) => {
  res.send('✅ API Backend opérationnelle');
});

// Route de santé pour Fly.io
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

app.use(errorMiddleware);

export default app;