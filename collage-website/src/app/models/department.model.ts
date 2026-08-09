export type DepartmentCategory = 'Science' | 'Arts' | 'Commerce';

export interface Course {
  id: string;
  name: string;
  code: string;
  duration: string;
  description: string;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  category: DepartmentCategory;
  description: string;
  shortDescription: string;
  icon: string;
  image?: string;
  headOfDepartment: string;
  duration: string;
  facultyCount: number;
  studentCount: number;
  establishedYear: number;
  courses: Course[];
  facilities: string[];
}