import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Task, User } from '@/lib/models';
import { ApiResponse } from '@/lib/api-response';
import { getUserFromRequest } from '@/lib/auth';
import { calculateMatchScore } from '@/lib/matching';
import logger from '@/lib/logger';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const userPayload: any = await getUserFromRequest(req);
    if (!userPayload || userPayload.role !== 'Volunteer') {
      return ApiResponse.error('Unauthorized', 401);
    }

    const volunteer = await User.findById(userPayload.id);
    if (!volunteer) return ApiResponse.error('Volunteer not found', 404);

    const openTasks = await Task.find({ status: 'Open' }).populate('creator', 'name organizationName');

    // Calculate match scores for all open tasks
    const recommendations = openTasks.map((task: any) => {
      const score = calculateMatchScore(volunteer, task);
      return {
        ...task.toObject(),
        matchScore: score
      };
    });

    // Sort by match score descending
    recommendations.sort((a, b) => b.matchScore - a.matchScore);

    return ApiResponse.success('Recommendations retrieved', recommendations.slice(0, 5));
  } catch (error: any) {
    logger.error('Recommendations API Error:', error);
    return ApiResponse.error('Failed to get recommendations', 500, error.message);
  }
}
