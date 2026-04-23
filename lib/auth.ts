import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { supabaseServer } from './supabase';

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-in-production';
const JWT_EXPIRY = '7d';

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function generateToken(userId: string, email: string): string {
  return jwt.sign(
    { userId, email, iat: Math.floor(Date.now() / 1000) },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRY }
  );
}

export function verifyToken(token: string): { userId: string; email: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as { userId: string; email: string };
    return decoded;
  } catch {
    return null;
  }
}

export async function registerUser(email: string, password: string, name?: string) {
  const existingUser = await supabaseServer
    .from('users')
    .select('id')
    .eq('email', email)
    .single();

  if (existingUser.data) {
    throw new Error('User already exists');
  }

  const passwordHash = await hashPassword(password);

  const { data, error } = await supabaseServer.from('users').insert([
    {
      email,
      password_hash: passwordHash,
      name: name || email.split('@')[0],
    },
  ]);

  if (error) throw error;
  return data;
}

export async function loginUser(email: string, password: string) {
  const { data, error } = await supabaseServer
    .from('users')
    .select('*')
    .eq('email', email)
    .single();

  if (error || !data) {
    throw new Error('Invalid credentials');
  }

  const isPasswordValid = await verifyPassword(password, data.password_hash);
  if (!isPasswordValid) {
    throw new Error('Invalid credentials');
  }

  const token = generateToken(data.id, data.email);
  return { user: data, token };
}
