// Fichier: src/middlewares/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config/config';
import prisma from '../prisma/client';
import ApiError from '../errors/ApiError';

export interface AuthenticatedRequest extends Request {
  user?: any;
}

export const protect = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.cookies.token;
  if (!token) throw new ApiError(401, 'Not authorized');

  try {
    const decoded = jwt.verify(token, config.jwtSecret) as { userId: string };
    const user = await prisma.user.findUnique({ where: { id: decoded.userId } });
    if (!user) throw new ApiError(401, 'User not found');
    (req as any).user = user;
    next();
  } catch {
    throw new ApiError(401, 'Invalid token');
  }
};

export const authenticateToken = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  console.log(`Authorization header: ${authHeader}`);
  console.log(`Token: ${token}`);

  if (!token) {
    console.log('No token provided');
    return res.status(401).json({ error: 'Access token is missing' });
  }

  try {
    const secret = config.jwtSecret;

    if (!secret) {
      // throw new Error('JWT secret is not defined');
      return res.status(500).json({ error: 'JWT secret is not configured' });
    }

    const decoded = jwt.verify(token, secret);
    console.log(`Decoded token: ${decoded}`);
    (req as AuthenticatedRequest).user = decoded;
    next();
  } catch (err) {
    console.error('❌ JWT verification error:', err);
    return res.status(403).json({ error: 'Invalid or expired access token' });
  }
};

export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as AuthenticatedRequest).user;

    if (!user || user.role !== role) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }

    next();
  }
}