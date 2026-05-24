import type { AppJwtPayload } from '../utils/jwt.js';

declare global {
  namespace Express {
    interface Request {
      authUser?: AppJwtPayload;
    }
  }
}

export {};
