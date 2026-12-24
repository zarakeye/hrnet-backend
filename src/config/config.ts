// Fichier: src/config/config.ts
import 'dotenv/config';
import { z } from 'zod';
import type { StringValue } from 'ms';

/**
 * La configuration de l'API, lue UNE fois au démarrage et validée : une variable manquante ou mal
 * formée arrête le serveur tout de suite, avec son nom (jamais sa valeur), au lieu d'une panne
 * plus tard, au premier appel qui en a besoin. Le reste du code lit `config`, jamais process.env.
 */
const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
    PORT: z.coerce.number().int().positive().default(3000),
    DATABASE_URL: z.string().min(1),
    JWT_SECRET: z.string().min(1),
    JWT_EXPIRE: z.string().default('24h'),
    // Mot de passe unique de l'application, échangé contre un jeton à la connexion.
    CACHE_PASSWORD: z.string().min(1),
    // Clé AES-256 : 32 octets écrits en hexadécimal (64 caractères).
    ENCRYPTION_KEY: z.string().regex(/^[0-9a-fA-F]{64}$/, 'doit faire 64 caractères hexadécimaux'),
    // Origines autorisées à appeler l'API depuis un navigateur (CORS).
    PRODUCTION_ORIGIN: z.string().url().optional(),
    DEVELOPMENT_ORIGIN: z.string().url().optional(),
  })
  .refine((env) => env.PRODUCTION_ORIGIN || env.DEVELOPMENT_ORIGIN, {
    message: 'au moins une origine (PRODUCTION_ORIGIN ou DEVELOPMENT_ORIGIN) est nécessaire',
    path: ['PRODUCTION_ORIGIN'],
  });

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('❌ Configuration invalide :');
  for (const issue of parsed.error.issues) {
    console.error(`   ${issue.path.join('.')} : ${issue.message}`);
  }
  process.exit(1);
}
const env = parsed.data;

export default {
  nodeEnv: env.NODE_ENV,
  port: env.PORT,
  databaseUrl: env.DATABASE_URL,
  jwtSecret: env.JWT_SECRET,
  jwtExpire: env.JWT_EXPIRE as StringValue,
  cachePassword: env.CACHE_PASSWORD,
  encryptionKey: env.ENCRYPTION_KEY,
  corsOrigins: [env.PRODUCTION_ORIGIN, env.DEVELOPMENT_ORIGIN].filter((o): o is string => Boolean(o)),
};
