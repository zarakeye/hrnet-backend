// Fichier: src/middlewares/error.middleware.ts
import { Request, Response, NextFunction } from 'express';
import ApiError from '../errors/ApiError';

export default function errorMiddleware(err: Error, req: Request, res: Response, next: NextFunction) {
  const status = err instanceof ApiError ? err.statusCode : 500;
  res.status(status).json({ message: err.message || 'Internal Server Error' });
}