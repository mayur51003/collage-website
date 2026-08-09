export interface SocialLinks {
  email: string;
  linkedin?: string;
  researchGate?: string;
  twitter?: string;
}

export interface Faculty {
  id: string;
  name: string;
  designation: string;
  departmentId: string;
  departmentName: string;
  qualification: string;
  experienceYears: number;
  specialization: string;
  image: string;
  socials: SocialLinks;
}