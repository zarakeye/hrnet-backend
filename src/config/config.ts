// Fichier: src/config/config.ts
import type { StringValue } from 'ms';
import dotenv from 'dotenv';

dotenv.config();

export default {
  port: process.env.PORT,
  jwtSecret: process.env.JWT_SECRET!,
  jwtExpire: (process.env.JWT_EXPIRE as StringValue) ?? '7d',
  cookieExpire: parseInt(process.env.COOKIE_EXPIRE || '7'),
  dbHost: process.env.DB_HOST,
  dbUser: process.env.DB_USER,
  dbPassword: process.env.DB_PASSWORD,
  dbName: process.env.DB_NAME,
  databaseUrl: process.env.DATABASE_URL!,
};
