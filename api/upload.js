import { put } from '@vercel/blob';
import { getUserFromReq } from './utils/auth.js';

export const config = {
  api: {
    bodyParser: false, // Disallow body parsing to consume as stream
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const user = getUserFromReq(req);
  if (!user) return res.status(401).json({ error: 'Not authenticated' });

  try {
    const filename = req.query.filename || `upload-${Date.now()}`;
    const folder = req.query.folder || 'profiles';
    const path = `${user.id}/${folder}/${filename}`;

    const blob = await put(path, req, {
      access: 'public',
      token: process.env.BLOB_READ_WRITE_TOKEN,
    });

    return res.status(200).json({ url: blob.url });
  } catch (error) {
    console.error('Upload error:', error);
    return res.status(500).json({ error: 'Upload failed' });
  }
}
