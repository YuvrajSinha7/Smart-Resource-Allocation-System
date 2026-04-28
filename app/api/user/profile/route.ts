import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { User } from '@/lib/models';
import { getUserFromRequest } from '@/lib/auth';

// GET current user profile
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userData = await User.findById(user.id).select('-password');
    return NextResponse.json(userData);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PATCH current user profile
export async function PATCH(req: NextRequest) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    // Prevent sensitive field updates via this route
    delete body.password;
    delete body.email;
    delete body.role;

    const updatedUser = await User.findByIdAndUpdate(user.id, body, { new: true }).select('-password');
    return NextResponse.json(updatedUser);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
