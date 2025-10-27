export interface Education {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate?: string;
}

export interface WorkExperience {
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
}

export interface CandidateFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  educations: Education[];
  workExperiences: WorkExperience[];
  cv: File | null;
}

export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cvPath?: string;
  educations: Education[];
  workExperiences: WorkExperience[];
  createdAt: string;
  updatedAt: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}
