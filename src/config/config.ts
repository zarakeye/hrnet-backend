// Fichier: src/config/config.ts
import type { StringValue } from 'ms';
import dotenv from 'dotenv';

dotenv.config();

export default {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET!,
  jwtExpire: (process.env.JWT_EXPIRE as StringValue) ?? '7d',
  cookieExpire: parseInt(process.env.COOKIE_EXPIRE || '7'),
  databaseUrl: process.env.DATABASE_URL!,
};
