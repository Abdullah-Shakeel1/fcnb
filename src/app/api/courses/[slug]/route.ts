import { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';
import { successResponse, notFoundResponse, serverErrorResponse } from '@/lib/utils/api-response';

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const course = await prisma.course.findUnique({
      where: { slug: params.slug },
    });

    if (!course) {
      return notFoundResponse('Course not found');
    }

    return successResponse(course);
  } catch (error) {
    return serverErrorResponse(error);
  }
}
