import jwt from 'jsonwebtoken';
import type { Role } from '../models/types.js';
import { env } from '../config/env.js';

export interface AuthTokenPayload {
  userId: string;
  role: Role;
}

export function signToken(payload: AuthTokenPayload) {
  return jwt.sign(payload, env.JWT_SECRET, { expiresIn: '7d' });
}

export function verifyToken(token: string) {
  return jwt.verify(token, env.JWT_SECRET) as AuthTokenPayload;
}
