import { z } from 'zod';

export const trackingSchema = z.object({
  cnic: z.string().regex(/^\d{5}-\d{7}-\d{1}$/, 'Invalid CNIC format').optional(),
  bFormNumber: z.string().optional(),
  applicationNumber: z.string().regex(/^FCNB\d{8}$/, 'Invalid application number format'),
}).refine(
  (data) => data.cnic || data.bFormNumber,
  {
    message: 'Either CNIC or B-Form number is required',
    path: ['cnic'],
  }
);

export type TrackingInput = z.infer<typeof trackingSchema>;
