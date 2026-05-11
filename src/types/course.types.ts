export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription?: string;
  imageUrl?: string;
  qualification: string;
  ageMin: number;
  ageMax: number;
  gender: string;
  lastDate: Date | string;
  isActive: boolean;
  heightMin?: number;
  heightMax?: number;
  weightMin?: number;
  weightMax?: number;
  maritalStatus?: string[];
  nationality?: string[];
  physicalStandards?: Record<string, unknown>;
  requiredDocuments?: Record<string, unknown>;
  selectionProcess?: Record<string, unknown>;
  instructions?: Record<string, unknown>;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface CourseCardData {
  id: string;
  slug: string;
  title: string;
  shortDescription?: string;
  imageUrl?: string;
  qualification: string;
  ageMin: number;
  ageMax: number;
  lastDate: Date | string;
}
