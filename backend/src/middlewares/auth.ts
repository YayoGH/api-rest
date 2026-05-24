import type { RequestHandler } from 'express';
import { verifyToken } from '../utils/jwt.js';

export const authenticate: RequestHandler = (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization?.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Token requerido' });
  }

  const token = authorization.replace('Bearer ', '').trim();

  try {
    req.authUser = verifyToken(token);
    next();
  } catch {
    return res.status(401).json({ message: 'Token invalido o expirado' });
  }
};
