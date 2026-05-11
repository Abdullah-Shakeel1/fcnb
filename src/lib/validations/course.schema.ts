import { z } from 'zod';

export const courseSchema = z.object({
  slug: z.string().min(1),
  title: z.string().min(3).max(200),
  description: z.string().min(10),
  shortDescription: z.string().optional(),
  imageUrl: z.string().url().optional(),
  qualification: z.string().min(1),
  ageMin: z.number().int().min(16).max(100),
  ageMax: z.number().int().min(16).max(100),
  gender: z.enum(['MALE', 'FEMALE', 'BOTH']),
  lastDate: z.date(),
  isActive: z.boolean().default(true),
  heightMin: z.number().optional(),
  heightMax: z.number().optional(),
  weightMin: z.number().optional(),
  weightMax: z.number().optional(),
});

export type CourseInput = z.infer<typeof courseSchema>;
