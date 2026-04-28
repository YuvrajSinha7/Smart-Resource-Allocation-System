import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Notification, User } from '@/lib/models';
import { getUserFromRequest } from '@/lib/auth';
import Pusher from 'pusher';

const pusher = new Pusher({
  appId: process.env.PUSHER_APP_ID!,
  key: process.env.NEXT_PUBLIC_PUSHER_KEY!,
  secret: process.env.PUSHER_SECRET!,
  cluster: process.env.NEXT_PUBLIC_PUSHER_CLUSTER!,
  useTLS: true,
});

import { ApiResponse } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    
    // Strict RBAC
    if (!user || user.role !== 'Hospital') {
      logger.warn(`Unauthorized SOS attempt by user: ${user?.id || 'Anonymous'}`);
      return ApiResponse.error('Only hospitals can trigger SOS', 403);
    }

    const body = await req.json();
    const { location, message } = body;

    if (!location || !message) {
      return ApiResponse.error('Missing location or message', 400);
    }

    // 1. Location-Based Filtering (CRITICAL FIX)
    // Only notify users in the same region
    const targetRegion = user.region || location;
    const nearbyUsers = await User.find({ 
      region: targetRegion, 
      role: { $in: ['Volunteer', 'NGO'] },
      availability: { $ne: 'Unavailable' }
    });
    
    logger.info(`Broadcasting SOS from ${user.name} to ${nearbyUsers.length} users in ${targetRegion}`);

    const notifications = nearbyUsers.map(u => ({
      recipient: u._id,
      message: `EMERGENCY SOS: ${message} at ${location}`,
      type: 'Emergency',
    }));

    if (notifications.length > 0) {
      await Notification.insertMany(notifications);
    }

    // 2. Real-time broadcast (Filtered by region-specific channel in production)
    await pusher.trigger('emergency-channel', 'sos-alert', {
      hospital: user.name,
      location,
      message,
      region: targetRegion,
      timestamp: new Date(),
    });

    return ApiResponse.success('SOS Broadcasted to nearby responders', { 
      notifiedCount: nearbyUsers.length 
    });

  } catch (error: any) {
    logger.error('SOS API Error:', error);
    return ApiResponse.error('Internal server error during SOS broadcast', 500, error.message);
  }
}
