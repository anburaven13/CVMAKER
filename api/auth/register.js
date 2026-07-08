import { neon } from '@neondatabase/serverless';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { setCookie } from '../utils/auth.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  // Neon uses DATABASE_URL instead of Vercel's old POSTGRES_URL
  const sql = neon(process.env.DATABASE_URL || process.env.POSTGRES_URL);

  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

    // Check if user exists
    const existingRows = await sql`SELECT id FROM users WHERE email = ${email}`;
    if (existingRows.length > 0) return res.status(400).json({ error: 'User already exists' });

    // Hash password
    const password_hash = await bcrypt.hash(password, 10);

    // Insert user
    const rows = await sql`
      INSERT INTO users (email, password_hash) 
      VALUES (${email}, ${password_hash}) 
      RETURNING id, email
    `;

    const user = rows[0];

    // Create JWT
    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || 'your-super-secret-jwt-key', { expiresIn: '7d' });
    setCookie(res, token);

    return res.status(200).json({ user: { id: user.id, email: user.email } });
  } catch (error) {
    console.error('Registration error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
