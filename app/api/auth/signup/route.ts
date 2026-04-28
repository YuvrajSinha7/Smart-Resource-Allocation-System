import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import { User } from '@/lib/models';
import { signToken } from '@/lib/auth';
import { z } from 'zod';

import { ApiResponse } from '@/lib/api-response';
import logger from '@/lib/logger';

const SignupSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(['Volunteer', 'NGO', 'Hospital', 'Government']),
  region: z.string(),
  organizationName: z.string().optional(),
  skills: z.array(z.string()).optional(),
  department: z.string().optional(),
});

import { rateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    const limitReached = await rateLimit(req, 5, 60000); // 5 signups per minute
    if (limitReached) return limitReached;

    await connectDB();
    const body = await req.json();
    
    // Validate input
    const validatedData = SignupSchema.parse(body);
    const { name, email, password, role, ...otherFields } = validatedData;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      logger.warn(`Signup attempt with existing email: ${email}`);
      return ApiResponse.error('User already exists', 400);
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      ...otherFields,
    });

    // Generate token
    const token = signToken({ id: user._id, role: user.role, name: user.name, region: user.region });

    logger.info(`New user registered: ${email} (${role})`);

    return ApiResponse.success('User created successfully', {
      token,
      user: { id: user._id, name: user.name, role: user.role, email: user.email, region: user.region }
    }, 201);

  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return ApiResponse.error(error.errors[0].message, 400);
    }
    logger.error('Signup API Error:', error);
    return ApiResponse.error('Internal server error', 500, error.message);
  }
}
