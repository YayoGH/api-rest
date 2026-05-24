import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { HttpError } from '../utils/httpError.js';

export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  if (error instanceof HttpError) {
    return res.status(error.statusCode).json({ message: error.message });
  }

  if (typeof error === 'object' && error !== null && 'code' in error) {
    const code = String(error.code);

    if (code === '23505') {
      return res.status(409).json({ message: 'El recurso ya existe o viola una restriccion unica' });
    }

    if (code === '23503') {
      return res.status(400).json({ message: 'La operacion viola una relacion requerida en la base de datos' });
    }
  }

  if (error instanceof ZodError) {
    return res.status(400).json({
      message: 'Datos invalidos',
      errors: error.issues
    });
  }

  console.error(error);

  return res.status(500).json({ message: 'Error interno del servidor' });
};
