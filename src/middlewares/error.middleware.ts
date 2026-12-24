// Fichier: src/middlewares/error.middleware.ts
import { Request, Response, NextFunction } from 'express';
import ApiError from '../errors/ApiError';

/**
 * Dernier middleware de l'application : une ApiError garde son statut ; toute autre erreur
 * devient un 500, journalisé ici (le client ne reçoit qu'un message générique).
 */
export default function errorMiddleware(err: Error, _req: Request, res: Response, _next: NextFunction) {
  const status = err instanceof ApiError ? err.statusCode : 500;
  if (status === 500) console.error('Unhandled error:', err);
  res.status(status).json({ message: status === 500 ? 'Internal Server Error' : err.message });
}
