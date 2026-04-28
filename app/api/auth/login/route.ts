import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import { User } from '@/lib/models';
import { signToken } from '@/lib/auth';

import { ApiResponse } from '@/lib/api-response';
import logger from '@/lib/logger';

import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    const limitReached = await rateLimit(req, 10, 60000); // 10 attempts per minute
    if (limitReached) return limitReached;

    await connectDB();
    const body = await req.json();
    const { email, password } = body;

    if (!email || !password) {
      return ApiResponse.error('Email and password are required', 400);
    }

    const user = await User.findOne({ email });
    if (!user) {
      logger.warn(`Failed login attempt for email: ${email}`);
      return ApiResponse.error('Invalid credentials', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      logger.warn(`Incorrect password for user: ${email}`);
      return ApiResponse.error('Invalid credentials', 401);
    }

    const token = signToken({ id: user._id, role: user.role, name: user.name, region: user.region });

    logger.info(`User logged in: ${email} (${user.role})`);

    return ApiResponse.success('Login successful', {
      token,
      user: { id: user._id, name: user.name, role: user.role, email: user.email, region: user.region }
    });

  } catch (error: any) {
    logger.error('Login API Error:', error);
    return ApiResponse.error('Internal server error', 500, error.message);
  }
}
