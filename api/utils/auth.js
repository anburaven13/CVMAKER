import jwt from 'jsonwebtoken';
import cookie from 'cookie';

export function getUserFromReq(req) {
  const cookies = cookie.parse(req.headers.cookie || '');
  const token = cookies.auth_token;
  if (!token) return null;
  try {
    return jwt.verify(token, process.env.JWT_SECRET || 'your-super-secret-jwt-key');
  } catch (err) {
    return null;
  }
}

export function setCookie(res, token) {
  const serialized = cookie.serialize('auth_token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 7, // 1 week
    path: '/',
  });
  res.setHeader('Set-Cookie', serialized);
}

export function clearCookie(res) {
  const serialized = cookie.serialize('auth_token', '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: -1,
    path: '/',
  });
  res.setHeader('Set-Cookie', serialized);
}
