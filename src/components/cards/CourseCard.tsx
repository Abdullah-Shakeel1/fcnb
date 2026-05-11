'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { CourseCardData } from '@/types/course.types';

interface CourseCardProps {
  course: CourseCardData;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course }) => {
  const formatDate = (date: Date | string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="group relative overflow-hidden rounded-lg border border-gray-700 bg-gradient-to-br from-gray-900 to-black shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-military-green/20 hover:-translate-y-1">
      {course.imageUrl && (
        <div className="relative h-48 w-full overflow-hidden">
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-110"
            unoptimized
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
      )}

      <div className="p-6">
        <h3 className="mb-2 text-xl font-bold text-white group-hover:text-military-green transition-colors">
          {course.title}
        </h3>

        {course.shortDescription && (
          <p className="mb-4 text-sm text-gray-300 line-clamp-2">
            {course.shortDescription}
          </p>
        )}

        <div className="mb-4 space-y-2 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Qualification:</span>
            <span className="font-medium text-gray-200">{course.qualification}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Age Range:</span>
            <span className="font-medium text-gray-200">
              {course.ageMin} - {course.ageMax} years
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-gray-400">Last Date:</span>
            <span className="font-medium text-red-400">{formatDate(course.lastDate)}</span>
          </div>
        </div>

        <Link
          href={`/courses/${course.slug}/eligibility`}
          className="block w-full rounded-md bg-military-green px-4 py-3 text-center font-semibold text-white transition-all duration-300 hover:bg-opacity-90 hover:shadow-lg hover:shadow-military-green/30 focus:outline-none focus:ring-2 focus:ring-military-green focus:ring-offset-2 focus:ring-offset-gray-900"
        >
          View Eligibility
        </Link>
      </div>
    </div>
  );
};
