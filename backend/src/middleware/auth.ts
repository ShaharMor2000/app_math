import type { NextFunction, Request, Response } from 'express';
import type { Role } from '../models/types.js';
import { User } from '../models/User.js';
import { verifyToken } from '../utils/auth.js';

declare global {
  namespace Express {
    interface Request {
      user?: { id: string; role: Role };
    }
  }
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  const token = header?.startsWith('Bearer ') ? header.slice(7) : undefined;

  if (!token) {
    res.status(401).json({ message: 'Missing authorization token' });
    return;
  }

  try {
    const payload = verifyToken(token);
    const user = await User.findById(payload.userId).select('_id role isActive');
    if (!user || !user.isActive) {
      res.status(401).json({ message: 'Invalid user' });
      return;
    }
    req.user = { id: user.id, role: user.role };
    next();
  } catch {
    res.status(401).json({ message: 'Invalid authorization token' });
  }
}

export function requireRole(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      res.status(403).json({ message: 'Forbidden' });
      return;
    }
    next();
  };
}
