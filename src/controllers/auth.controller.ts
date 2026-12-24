// Fichier: src/controllers/auth.controller.ts
import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

export const login = async (req: Request, res: Response) => {
  try {
    const { password } = req.body;

    if (!password) {
      return res.status(400).json({ error: 'Password is required' });
    }

    // Vérifier le mot de passe (comparaison avec celui de l'environnement)
    const envPassword = process.env.CACHE_PASSWORD;
    if (!envPassword) {
      console.error('CACHE_PASSWORD not configured');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    if (password !== envPassword) {
      console.log('Invalid password attempt');
      return res.status(401).json({ error: 'Invalid password' });
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error('JWT_SECRET not configured');
      return res.status(500).json({ error: 'Server configuration error' });
    }

    // Générer un token JWT
    const token = jwt.sign(
      { role: 'user' },
      secret,
      { expiresIn: '24h' }
    );

    res.json({ token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyToken = (req: Request, res: Response) => {
  res.json({ valid: true });
};