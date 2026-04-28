import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import { User, Task } from '@/lib/models';
import { ApiResponse } from '@/lib/api-response';
import logger from '@/lib/logger';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    
    // Aggregate volunteers by completed tasks
    const leaderboard = await Task.aggregate([
      { $match: { status: 'Completed' } },
      { $group: { _id: '$assignedTo', completedTasks: { $sum: 1 } } },
      { $sort: { completedTasks: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'user'
        }
      },
      { $unwind: '$user' },
      {
        $project: {
          _id: 1,
          completedTasks: 1,
          name: '$user.name',
          region: '$user.region'
        }
      }
    ]);

    return ApiResponse.success('Leaderboard retrieved', leaderboard);
  } catch (error: any) {
    logger.error('Leaderboard API Error:', error);
    return ApiResponse.error('Failed to retrieve leaderboard', 500, error.message);
  }
}
