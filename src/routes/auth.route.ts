// Fichier: src/routes/auth.route.ts
import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import { login, verifyToken } from '../controllers/auth.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

// Contre les essais de mot de passe en rafale : 10 tentatives par quart d'heure et par adresse.
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many login attempts, please try again later.' },
});

router.post('/login', loginLimiter, login);
router.get('/verify', authenticateToken, verifyToken);

export default router;
