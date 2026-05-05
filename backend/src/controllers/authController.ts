import bcrypt from 'bcryptjs';
import type { Request, Response } from 'express';
import { z } from 'zod';
import { Admin } from '../models/Admin.js';
import { Student } from '../models/Student.js';
import { User } from '../models/User.js';
import { signToken } from '../utils/auth.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['student', 'admin']).default('student'),
  grade: z.union([z.literal(7), z.literal(8), z.literal(9), z.literal(10)]).optional(),
  language: z.enum(['he', 'en']).default('he')
});

export async function register(req: Request, res: Response) {
  const input = registerSchema.parse(req.body);
  const existing = await User.findOne({ email: input.email });
  if (existing) {
    res.status(409).json({ message: 'Email already exists' });
    return;
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user = await User.create({ ...input, passwordHash });

  if (input.role === 'student') {
    await Student.create({
      userId: user._id,
      grade: input.grade ?? 8,
      strengths: ['linear-equations'],
      weaknesses: ['functions'],
      mastery: [
        { topic: 'linear-equations', score: 72 },
        { topic: 'geometry', score: 58 },
        { topic: 'functions', score: 40 }
      ]
    });
  } else {
    await Admin.create({ userId: user._id, permissions: ['manage_users', 'manage_content', 'view_analytics'] });
  }

  res.status(201).json({
    token: signToken({ userId: user.id, role: user.role }),
    user: { id: user.id, name: user.name, email: user.email, role: user.role, language: user.language }
  });
}

export async function login(req: Request, res: Response) {
  const input = z.object({ email: z.string().email(), password: z.string().min(1) }).parse(req.body);
  const user = await User.findOne({ email: input.email });
  if (!user || !(await user.comparePassword(input.password))) {
    res.status(401).json({ message: 'Invalid email or password' });
    return;
  }

  res.json({
    token: signToken({ userId: user.id, role: user.role }),
    user: { id: user.id, name: user.name, email: user.email, role: user.role, language: user.language }
  });
}

export async function me(req: Request, res: Response) {
  const user = await User.findById(req.user?.id).select('name email role language avatarUrl');
  res.json({ user });
}
