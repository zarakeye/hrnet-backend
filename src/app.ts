// Fichier: src/app.ts
import express from 'express';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';
import morganMiddleware from './middlewares/morgan.middleware';
import errorMiddleware from './middlewares/error.middleware';
import authRoutes from './routes/auth.route';
import userRoutes from './routes/user.route';
import morgan from 'morgan';

const app = express();
app.use(morgan('dev'));

app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(morganMiddleware);

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

app.get('/', (_, res) => {
  res.send('✅ API Backend opérationnelle');
});

app.use(errorMiddleware);

export default app;