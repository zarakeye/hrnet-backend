// // Fichier: src/controllers/auth.controller.ts
// import { Request, Response } from 'express';
// import prisma from '../prisma/client';
// import bcrypt from 'bcryptjs';
// import { generateToken } from '../utils/generateToken';
// import config from '../config/config';
// import ApiError from '../errors/ApiError';

// export const register = async (req: Request, res: Response) => {
//   const { email, password, firstName, lastName } = req.body;
//   const hashedPassword = await bcrypt.hash(password, 10);
//   const user = await prisma.user.create({
//     data: { email, password: hashedPassword, firstName, lastName },
//   });
//   const token = generateToken(user.id);
//   res.cookie('token', token, {
//     httpOnly: true,
//     maxAge: config.cookieExpire * 24 * 60 * 60 * 1000,
//   });
//   res.status(201).json({ id: user.id, email: user.email });
// };

// export const login = async (req: Request, res: Response) => {
//   const { email, password } = req.body;
//   const user = await prisma.user.findUnique({ where: { email } });
//   if (!user || !(await bcrypt.compare(password, user.password))) {
//     throw new ApiError(401, 'Invalid credentials');
//   }
//   const token = generateToken(user.id);
//   res.cookie('token', token, {
//     httpOnly: true,
//     maxAge: config.cookieExpire * 24 * 60 * 60 * 1000,
//   });
//   res.status(200).json({ id: user.id, email: user.email });
// };

// server/src/controllers/auth.controller.ts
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
      console.error('CACHE_PASSWORD not configured')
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

    console.log('Login successful, token generated');
    res.json({ token });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const verifyToken = (req: Request, res: Response) => {
  res.json({ valid: true });
};