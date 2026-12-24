// Fichier: src/middlewares/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config/config';

export interface AuthenticatedRequest extends Request {
  user?: string | jwt.JwtPayload;
}

/**
 * Vérifie le jeton « Authorization: Bearer … ». Le jeton n'est jamais journalisé.
 */
export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token is missing' });
  }

  const secret = config.jwtSecret;
  if (!secret) {
    return res.status(500).json({ error: 'JWT secret is not configured' });
  }

  try {
    (req as AuthenticatedRequest).user = jwt.verify(token, secret);
    next();
  } catch {
    return res.status(403).json({ error: 'Invalid or expired access token' });
  }
};
