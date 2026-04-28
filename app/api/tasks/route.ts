import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import { Task, User } from '@/lib/models';
import { getUserFromRequest } from '@/lib/auth';

import { ApiResponse } from '@/lib/api-response';
import logger from '@/lib/logger';

// GET tasks (with role-based filtering)
export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    
    let query = {};
    if (user?.role === 'Volunteer') {
      // Volunteers see Open tasks in their region or tasks assigned to them
      query = { 
        $or: [
          { status: 'Open', location: user.region }, 
          { assignedTo: user.id }
        ] 
      };
    } else if (user?.role === 'NGO' || user?.role === 'Hospital') {
      // NGOs/Hospitals see tasks they created
      query = { creator: user.id };
    }

    const tasks = await Task.find(query)
      .populate('creator', 'name organizationName')
      .sort({ createdAt: -1 });
      
    return ApiResponse.success('Tasks retrieved successfully', tasks);
  } catch (error: any) {
    logger.error('Tasks GET Error:', error);
    return ApiResponse.error('Failed to retrieve tasks', 500, error.message);
  }
}

// POST new task (NGO/Hospital only)
export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const user: any = await getUserFromRequest(req);
    if (!user || (user.role !== 'NGO' && user.role !== 'Hospital')) {
      logger.warn(`Unauthorized task creation attempt by: ${user?.id}`);
      return ApiResponse.error('Unauthorized', 403);
    }

    const body = await req.json();
    
    if (!body.title || !body.location) {
      return ApiResponse.error('Title and location are required', 400);
    }

    const task = await Task.create({
      ...body,
      creator: user.id,
    });

    logger.info(`New task created: ${task.title} by ${user.name}`);

    return ApiResponse.success('Task created successfully', task, 201);
  } catch (error: any) {
    logger.error('Tasks POST Error:', error);
    return ApiResponse.error('Failed to create task', 500, error.message);
  }
}
