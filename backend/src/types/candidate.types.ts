export interface CreateCandidateDTO {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  educations: EducationDTO[];
  workExperiences: WorkExperienceDTO[];
}

export interface EducationDTO {
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate?: string;
}

export interface WorkExperienceDTO {
  company: string;
  position: string;
  description: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
}

export interface CandidateResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  cvPath?: string;
  educations: EducationDTO[];
  workExperiences: WorkExperienceDTO[];
  createdAt: Date;
  updatedAt: Date;
}
