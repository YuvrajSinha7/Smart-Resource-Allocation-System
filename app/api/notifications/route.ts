import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Notification } from '@/lib/models';
import { getUserFromRequest } from '@/lib/auth';

import { ApiResponse } from '@/lib/api-response';
import logger from '@/lib/logger';

// GET notifications for current user
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    if (!user) {
      return ApiResponse.error('Unauthorized', 401);
    }

    const notifications = await Notification.find({ recipient: user.id })
      .sort({ createdAt: -1 })
      .limit(20);
      
    return ApiResponse.success('Notifications retrieved', notifications);
  } catch (error: any) {
    logger.error('Notifications GET Error:', error);
    return ApiResponse.error('Failed to retrieve notifications', 500, error.message);
  }
}

// PATCH mark notification as read
export async function PATCH(req: NextRequest) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    if (!user) {
      return ApiResponse.error('Unauthorized', 401);
    }

    const { id } = await req.json();
    const notification = await Notification.findOneAndUpdate(
      { _id: id, recipient: user.id },
      { isRead: true },
      { new: true }
    );

    if (!notification) {
      return ApiResponse.error('Notification not found', 404);
    }

    return ApiResponse.success('Notification marked as read', notification);
  } catch (error: any) {
    logger.error('Notifications PATCH Error:', error);
    return ApiResponse.error('Failed to update notification', 500, error.message);
  }
}
