import { neon } from '@neondatabase/serverless';
import { getUserFromReq } from '../utils/auth.js';

export default async function handler(req, res) {
  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ error: 'Not authenticated' });

  const sql = neon(process.env.DATABASE_URL || process.env.POSTGRES_URL);

  // GET: Fetch all resumes for the user
  if (req.method === 'GET') {
    try {
      const rows = await sql`
        SELECT * FROM resumes 
        WHERE user_id = ${user.id} 
        ORDER BY updated_at DESC
      `;
      return res.status(200).json({ data: rows });
    } catch (error) {
      console.error('Fetch resumes error:', error);
      return res.status(500).json({ error: 'Failed to fetch resumes' });
    }
  }

  // POST: Create or Update a resume
  if (req.method === 'POST') {
    try {
      const { id, title, data, score } = req.body;
      const jsonStr = JSON.stringify(data || {});

      if (id) {
        // Update existing
        const rows = await sql`
          UPDATE resumes 
          SET title = ${title || 'My Resume'}, 
              data = ${jsonStr}, 
              score = ${score || 0}, 
              updated_at = now() 
          WHERE id = ${id} AND user_id = ${user.id}
          RETURNING *
        `;
        if (rows.length === 0) return res.status(404).json({ error: 'Resume not found or unauthorized' });
        return res.status(200).json({ data: rows[0] });
      } else {
        // Insert new
        const rows = await sql`
          INSERT INTO resumes (user_id, title, data, score) 
          VALUES (${user.id}, ${title || 'My Resume'}, ${jsonStr}, ${score || 0})
          RETURNING *
        `;
        return res.status(200).json({ data: rows[0] });
      }
    } catch (error) {
      console.error('Save resume error:', error);
      return res.status(500).json({ error: 'Failed to save resume' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
