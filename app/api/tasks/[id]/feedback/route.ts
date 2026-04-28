import { NextRequest } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Feedback, Task } from '@/lib/models';
import { ApiResponse } from '@/lib/api-response';
import { getUserFromRequest } from '@/lib/auth';
import logger from '@/lib/logger';

export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    if (!user) return ApiResponse.error('Unauthorized', 401);

    const body = await req.json();
    const { rating, comment, to } = body;

    const task = await Task.findById(params.id);
    if (!task) return ApiResponse.error('Task not found', 404);

    if (task.status !== 'Completed') {
      return ApiResponse.error('Feedback can only be given for completed tasks', 400);
    }

    const feedback = await Feedback.create({
      task: params.id,
      from: user.id,
      to,
      rating,
      comment
    });

    logger.info(`Feedback submitted for task ${params.id} by ${user.name}`);

    return ApiResponse.success('Feedback submitted successfully', feedback, 201);
  } catch (error: any) {
    logger.error('Feedback API Error:', error);
    return ApiResponse.error('Failed to submit feedback', 500, error.message);
  }
}
