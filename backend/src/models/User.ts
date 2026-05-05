import bcrypt from 'bcryptjs';
import mongoose, { Schema } from 'mongoose';
import type { Language, Role } from './types.js';

export interface UserDocument extends mongoose.Document {
  name: string;
  email: string;
  passwordHash: string;
  role: Role;
  language: Language;
  avatarUrl?: string;
  isActive: boolean;
  comparePassword(password: string): Promise<boolean>;
}

const userSchema = new Schema<UserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['student', 'admin'], required: true },
    language: { type: String, enum: ['he', 'en'], default: 'he' },
    avatarUrl: String,
    isActive: { type: Boolean, default: true }
  },
  { timestamps: true }
);

userSchema.methods.comparePassword = function comparePassword(password: string) {
  return bcrypt.compare(password, this.passwordHash);
};

export const User = mongoose.model<UserDocument>('User', userSchema);
