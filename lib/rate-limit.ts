import { NextRequest, NextResponse } from 'next/server';

const rateLimitMap = new Map();

export async function rateLimit(req: NextRequest, limit: number = 100, windowMs: number = 60000) {
  const ip = req.headers.get('x-forwarded-for') || 'anonymous';
  const now = Date.now();
  
  if (!rateLimitMap.has(ip)) {
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return null;
  }

  const data = rateLimitMap.get(ip);
  if (now - data.lastReset > windowMs) {
    rateLimitMap.set(ip, { count: 1, lastReset: now });
    return null;
  }

  data.count++;
  if (data.count > limit) {
    return NextResponse.json({ error: 'Too many requests, please try again later.' }, { status: 429 });
  }

  return null;
}
