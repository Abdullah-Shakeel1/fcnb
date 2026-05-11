import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { successResponse, errorResponse, serverErrorResponse } from '@/lib/utils/api-response';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const active = searchParams.get('active');

    const courses = await prisma.course.findMany({
      where: active === 'true' ? { isActive: true } : undefined,
      select: {
        id: true,
        slug: true,
        title: true,
        shortDescription: true,
        imageUrl: true,
        qualification: true,
        ageMin: true,
        ageMax: true,
        lastDate: true,
        isActive: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return successResponse(courses);
  } catch (error) {
    return serverErrorResponse(error);
  }
}
