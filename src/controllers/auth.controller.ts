// Fichier: src/controllers/auth.controller.ts
import { Request, Response } from 'express';
import prisma from '../prisma/client';
import bcrypt from 'bcryptjs';
import { generateToken } from '../utils/generateToken';
import config from '../config/config';
import ApiError from '../errors/ApiError';

export const register = async (req: Request, res: Response) => {
  const { email, password, firstName, lastName } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { email, password: hashedPassword, firstName, lastName },
  });
  const token = generateToken(user.id);
  res.cookie('token', token, {
    httpOnly: true,
    maxAge: config.cookieExpire * 24 * 60 * 60 * 1000,
  });
  res.status(201).json({ id: user.id, email: user.email });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new ApiError(401, 'Invalid credentials');
  }
  const token = generateToken(user.id);
  res.cookie('token', token, {
    httpOnly: true,
    maxAge: config.cookieExpire * 24 * 60 * 60 * 1000,
  });
  res.status(200).json({ id: user.id, email: user.email });
};