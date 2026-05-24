import type { RequestHandler } from 'express';
import type { ZodType } from 'zod';

export function validate(schema: ZodType, target: 'body' | 'params' = 'body'): RequestHandler {
  return (req, res, next) => {
    const result = schema.safeParse(req[target]);

    if (!result.success) {
      return res.status(400).json({
        message: 'Datos invalidos',
        errors: result.error.issues.map((issue) => ({
          path: issue.path.join('.'),
          message: issue.message
        }))
      });
    }

    req[target] = result.data;
    next();
  };
}
