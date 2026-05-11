export const FORM_STEPS = [
  {
    id: 1,
    title: 'Personal Information',
    description: 'Basic personal details',
  },
  {
    id: 2,
    title: 'Address',
    description: 'Permanent and current address',
  },
  {
    id: 3,
    title: 'Education',
    description: 'Educational qualifications',
  },
  {
    id: 4,
    title: 'Documents',
    description: 'Upload required documents',
  },
  {
    id: 5,
    title: 'Test Center',
    description: 'Select test center and date',
  },
  {
    id: 6,
    title: 'Declaration',
    description: 'Terms and conditions',
  },
  {
    id: 7,
    title: 'Review',
    description: 'Review and submit',
  },
] as const;

export const DOCUMENT_TYPES = {
  PHOTO: 'PHOTO',
  CNIC: 'CNIC',
  BFORM: 'BFORM',
  DOMICILE: 'DOMICILE',
  MATRIC_CERT: 'MATRIC_CERT',
  INTER_CERT: 'INTER_CERT',
  BACHELOR_CERT: 'BACHELOR_CERT',
  OTHER: 'OTHER',
} as const;

export const DOCUMENT_TYPE_LABELS: Record<string, string> = {
  PHOTO: 'Passport Size Photo',
  CNIC: 'CNIC Copy',
  BFORM: 'B-Form Copy',
  DOMICILE: 'Domicile Certificate',
  MATRIC_CERT: 'Matric Certificate',
  INTER_CERT: 'Intermediate Certificate',
  BACHELOR_CERT: 'Bachelor Certificate',
  OTHER: 'Other Document',
};
