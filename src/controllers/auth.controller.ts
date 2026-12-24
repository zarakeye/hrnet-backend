// Fichier: src/controllers/auth.controller.ts
import { Request, Response } from 'express';
import { createHash, timingSafeEqual } from 'crypto';
import jwt from 'jsonwebtoken';
import config from '../config/config';

/**
 * Compare deux chaînes en temps constant : la durée de la comparaison ne révèle pas combien de
 * caractères du début sont justes. Les empreintes SHA-256 donnent deux tampons de même longueur,
 * ce qu'exige timingSafeEqual.
 */
const sameSecret = (a: string, b: string): boolean =>
  timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());

/**
 * Échange le mot de passe de l'application contre un jeton JWT.
 */
export const login = async (req: Request, res: Response) => {
  try {
    const { password } = req.body;

    if (typeof password !== 'string' || !password) {
      return res.status(400).json({ error: 'Password is required' });
    }

    if (!sameSecret(password, config.cachePassword)) {
      console.log('Invalid password attempt');
      return res.status(401).json({ error: 'Invalid password' });
    }

    const token = jwt.sign({ role: 'user' }, config.jwtSecret, { expiresIn: config.jwtExpire });
    res.json({ token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyToken = (req: Request, res: Response) => {
  res.json({ valid: true });
};
