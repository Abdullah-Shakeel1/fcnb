export interface PersonalInfo {
  fullName: string;
  fatherName: string;
  cnic?: string;
  bFormNumber?: string;
  dateOfBirth: Date;
  gender: 'MALE' | 'FEMALE';
  maritalStatus: 'SINGLE' | 'MARRIED';
  nationality: string;
  religion: string;
  email?: string;
  phone: string;
  whatsapp?: string;
  height: number;
  weight: number;
  bloodGroup?: string;
}

export interface Address {
  permanentStreet: string;
  permanentCity: string;
  permanentDistrict: string;
  permanentProvince: string;
  permanentPostalCode?: string;
  currentStreet?: string;
  currentCity?: string;
  currentDistrict?: string;
  currentProvince?: string;
  currentPostalCode?: string;
  isSameAsPermanent: boolean;
}

export interface Education {
  degree: string;
  board: string;
  institution: string;
  passingYear: number;
  totalMarks: number;
  obtainedMarks: number;
  percentage: number;
  grade?: string;
}

export interface Document {
  type: string;
  fileName: string;
  fileUrl: string;
  fileSize: number;
  mimeType: string;
}

export interface TestCenter {
  id: string;
  name: string;
  city: string;
  address: string;
  capacity: number;
  isActive: boolean;
}

export interface Application {
  id: string;
  applicationNumber: string;
  courseId: string;
  personalInfo: PersonalInfo;
  address: Address;
  education: Education[];
  documents: Document[];
  testCenterId?: string;
  preferredDate?: Date | string;
  status: ApplicationStatus;
  submittedAt: Date | string;
  reviewedAt?: Date | string;
  reviewedBy?: string;
  remarks?: string;
}

export type ApplicationStatus = 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED';

export interface ApplicationFormData {
  courseId: string;
  personalInfo: PersonalInfo;
  address: Address;
  education: Education[];
  documents: Document[];
  testCenterId?: string;
  preferredDate?: Date;
  declaration: {
    acceptTerms: boolean;
    digitalSignature: string;
  };
}
