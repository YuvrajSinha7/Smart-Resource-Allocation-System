import { NextResponse } from 'next/server';

export interface ApiResponseData {
  success: boolean;
  message: string;
  data?: any;
  error?: string;
}

export const ApiResponse = {
  success: (message: string, data: any = {}, status: number = 200) => {
    return NextResponse.json({
      success: true,
      message,
      data,
    }, { status });
  },

  error: (message: string, status: number = 500, error?: string) => {
    return NextResponse.json({
      success: false,
      message,
      error: error || message,
    }, { status });
  }
};
