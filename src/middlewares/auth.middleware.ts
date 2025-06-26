// Fichier: src/middlewares/auth.middleware.ts
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import config from '../config/config';
import prisma from '../prisma/client';
import ApiError from '../errors/ApiError';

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