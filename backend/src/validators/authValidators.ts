import { z } from 'zod';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'El nombre es obligatorio').max(120),
  email: z.string().trim().email('Email invalido').toLowerCase(),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres').max(72)
});

export const loginSchema = z.object({
  email: z.string().trim().email('Email invalido').toLowerCase(),
  password: z.string().min(8, 'La contrasena debe tener al menos 8 caracteres').max(72)
});
