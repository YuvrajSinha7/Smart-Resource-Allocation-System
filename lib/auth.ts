import jwt from 'jsonwebtoken';
import { NextRequest, NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-key-for-prod';

export function signToken(payload: any) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (err) {
    return null;
  }
}

export async function getUserFromRequest(req: NextRequest) {
  const authHeader = req.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  return verifyToken(token);
}

import { ApiResponse } from './api-response';

export function withRole(handler: Function, allowedRoles: string[]) {
  return async (req: NextRequest, ...args: any[]) => {
    const user: any = await getUserFromRequest(req);
    if (!user || !allowedRoles.includes(user.role)) {
      return ApiResponse.error('Unauthorized: Access denied', 403);
    }
    return handler(req, user, ...args);
  };
}
