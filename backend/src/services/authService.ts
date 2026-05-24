import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { query } from '../db/pool.js';
import { HttpError } from '../utils/httpError.js';
import { signToken } from '../utils/jwt.js';

interface AuthInput {
  name?: string;
  email: string;
  password: string;
}

interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  created_at: string;
}

function sanitizeUser(user: Pick<UserRow, 'id' | 'name' | 'email' | 'created_at'>) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    createdAt: user.created_at
  };
}

export async function registerUser(input: Required<AuthInput>) {
  const existingUser = await query<Pick<UserRow, 'id'>>('select id from users where email = $1 limit 1', [input.email]);

  if (existingUser.rowCount) {
    throw new HttpError(409, 'Ya existe un usuario con ese email');
  }

  const passwordHash = await bcrypt.hash(input.password, env.BCRYPT_SALT_ROUNDS);
  const result = await query<UserRow>(
    `insert into users (name, email, password_hash)
     values ($1, $2, $3)
     returning id, name, email, password_hash, created_at`,
    [input.name, input.email, passwordHash]
  );

  const user = result.rows[0];

  return {
    token: signToken({ userId: user.id, email: user.email }),
    user: sanitizeUser(user)
  };
}

export async function loginUser(input: AuthInput) {
  const result = await query<UserRow>(
    'select id, name, email, password_hash, created_at from users where email = $1 limit 1',
    [input.email]
  );

  const user = result.rows[0];

  if (!user) {
    throw new HttpError(401, 'Credenciales invalidas');
  }

  const matches = await bcrypt.compare(input.password, user.password_hash);

  if (!matches) {
    throw new HttpError(401, 'Credenciales invalidas');
  }

  return {
    token: signToken({ userId: user.id, email: user.email }),
    user: sanitizeUser(user)
  };
}
