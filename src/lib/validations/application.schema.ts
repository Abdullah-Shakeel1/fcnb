import { z } from 'zod';

export const personalInfoSchema = z.object({
  fullName: z.string().min(3, 'Full name must be at least 3 characters').max(100),
  fatherName: z.string().min(3, 'Father name must be at least 3 characters').max(100),
  cnic: z.string().regex(/^\d{5}-\d{7}-\d{1}$/, 'Invalid CNIC format (e.g., 12345-1234567-1)').optional().or(z.literal('')),
  bFormNumber: z.string().optional(),
  dateOfBirth: z.date({ required_error: 'Date of birth is required' }),
  gender: z.enum(['MALE', 'FEMALE'], { required_error: 'Gender is required' }),
  maritalStatus: z.enum(['SINGLE', 'MARRIED'], { required_error: 'Marital status is required' }),
  nationality: z.string().min(1, 'Nationality is required'),
  religion: z.string().min(1, 'Religion is required'),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  phone: z.string().regex(/^03\d{9}$/, 'Invalid phone number (e.g., 03001234567)'),
  whatsapp: z.string().optional(),
  height: z.number().min(120, 'Height must be at least 120 cm').max(250, 'Height must be less than 250 cm'),
  weight: z.number().min(30, 'Weight must be at least 30 kg').max(200, 'Weight must be less than 200 kg'),
  bloodGroup: z.string().optional(),
});

export const addressSchema = z.object({
  permanentStreet: z.string().min(5, 'Street address is required'),
  permanentCity: z.string().min(2, 'City is required'),
  permanentDistrict: z.string().min(2, 'District is required'),
  permanentProvince: z.string().min(2, 'Province is required'),
  permanentPostalCode: z.string().optional(),
  currentStreet: z.string().optional(),
  currentCity: z.string().optional(),
  currentDistrict: z.string().optional(),
  currentProvince: z.string().optional(),
  currentPostalCode: z.string().optional(),
  isSameAsPermanent: z.boolean().default(false),
});

export const educationSchema = z.object({
  degree: z.string().min(1, 'Degree is required'),
  board: z.string().min(1, 'Board/University is required'),
  institution: z.string().min(1, 'Institution is required'),
  passingYear: z.number().int().min(1950).max(new Date().getFullYear()),
  totalMarks: z.number().int().min(1),
  obtainedMarks: z.number().int().min(0),
  percentage: z.number().min(0).max(100),
  grade: z.string().optional(),
});

export const documentSchema = z.object({
  type: z.string().min(1),
  fileName: z.string().min(1),
  fileUrl: z.string().min(1),
  fileSize: z.number().int().positive(),
  mimeType: z.string().min(1),
});

export const testCenterSchema = z.object({
  testCenterId: z.string().min(1, 'Test center is required'),
  preferredDate: z.date().optional(),
});

export const declarationSchema = z.object({
  acceptTerms: z.boolean().refine((val) => val === true, {
    message: 'You must accept the terms and conditions',
  }),
  digitalSignature: z.string().min(3, 'Digital signature is required'),
});

export const applicationSchema = z.object({
  courseId: z.string().min(1),
  personalInfo: personalInfoSchema,
  address: addressSchema,
  education: z.array(educationSchema).min(1, 'At least one education record is required'),
  documents: z.array(documentSchema).min(1, 'At least one document is required'),
  testCenter: testCenterSchema.optional(),
  declaration: declarationSchema,
});

export type PersonalInfoInput = z.infer<typeof personalInfoSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
export type EducationInput = z.infer<typeof educationSchema>;
export type DocumentInput = z.infer<typeof documentSchema>;
export type TestCenterInput = z.infer<typeof testCenterSchema>;
export type DeclarationInput = z.infer<typeof declarationSchema>;
export type ApplicationInput = z.infer<typeof applicationSchema>;
