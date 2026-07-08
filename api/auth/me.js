import { getUserFromReq } from '../utils/auth.js';
import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const decoded = getUserFromReq(req);
  if (!decoded) return res.status(401).json({ error: 'Not authenticated' });

  const sql = neon(process.env.DATABASE_URL || process.env.POSTGRES_URL);

  try {
    const rows = await sql`SELECT id, email FROM users WHERE id = ${decoded.id}`;
    const user = rows[0];
    if (!user) return res.status(404).json({ error: 'User not found' });

    return res.status(200).json({ user });
  } catch (error) {
    return res.status(500).json({ error: 'Internal server error' });
  }
}
