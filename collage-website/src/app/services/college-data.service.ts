import { computed, inject, Injectable, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Department, DepartmentCategory } from "../models/department.model";
import { Faculty } from "../models/faculty.model";
import { FAQItem, GalleryItem, HighlightItem, Testimonial } from "../models/common.model";

@Injectable({
  providedIn: 'root'
})
export class CollegeDataService {
  private http = inject(HttpClient);

  private departmentsSignal = signal<Department[]>([]);
  private facultySignal = signal<Faculty[]>([]);
  private testimonialsSignal = signal<Testimonial[]>([]);
  private faqsSignal = signal<FAQItem[]>([]);
  private gallerySignal = signal<GalleryItem[]>([]);
  private highlightsSignal = signal<HighlightItem[]>([]);

  departmentSearchQuery = signal<string>('');
  selectedCategory = signal<DepartmentCategory | 'All'>('All');
  facultySearchQuery = signal<string>('');
  selectedFacultyDept = signal<string>('All');

  departments = this.departmentsSignal.asReadonly();
  faculty = this.facultySignal.asReadonly();
  testimonials = this.testimonialsSignal.asReadonly();
  faqs = this.faqsSignal.asReadonly();
  gallery = this.gallerySignal.asReadonly();
  highlights = this.highlightsSignal.asReadonly();

  constructor() {
    this.loadMockData();
  }

  private loadMockData(): void {
    this.http.get<Department[]>('data/departments.json').subscribe({
      next: (data) => this.departmentsSignal.set(data),
      error: (err) => console.error('Failed to load departments.json', err)
    });

    this.http.get<Faculty[]>('data/faculty.json').subscribe({
      next: (data) => this.facultySignal.set(data),
      error: (err) => console.error('Failed to load faculty.json', err)
    });

    this.http.get<Testimonial[]>('data/testimonials.json').subscribe({
      next: (data) => this.testimonialsSignal.set(data),
      error: (err) => console.error('Failed to load testimonials.json', err)
    });

    this.http.get<FAQItem[]>('data/faqs.json').subscribe({
      next: (data) => this.faqsSignal.set(data),
      error: (err) => console.error('Failed to load faqs.json', err)
    });

    this.http.get<GalleryItem[]>('data/gallery.json').subscribe({
      next: (data) => this.gallerySignal.set(data),
      error: (err) => console.error('Failed to load gallery.json', err)
    });

    this.http.get<HighlightItem[]>('data/highlights.json').subscribe({
      next: (data) => this.highlightsSignal.set(data),
      error: (err) => console.error('Failed to load highlights.json', err)
    });
  }

  // Computed Signal: Filtered Departments based on Search Query & Category Filter
  filteredDepartments = computed(() => {
    const query = this.departmentSearchQuery().toLowerCase().trim();
    const category = this.selectedCategory();
    return this.departmentsSignal().filter(dept => {
      const matchesSearch = !query ||
        dept.name.toLowerCase().includes(query) ||
        dept.description.toLowerCase().includes(query) ||
        dept.code.toLowerCase().includes(query);
      const matchesCategory = category === 'All' || dept.category === category;
      return matchesSearch && matchesCategory;
    });
  });

  // Computed Signal: Filtered Faculty based on Name Search & Department Filter
  filteredFaculty = computed(() => {
    const query = this.facultySearchQuery().toLowerCase().trim();
    const deptId = this.selectedFacultyDept();
    return this.facultySignal().filter(fac => {
      const matchesSearch = !query ||
        fac.name.toLowerCase().includes(query) ||
        fac.specialization.toLowerCase().includes(query) ||
        fac.qualification.toLowerCase().includes(query);
      const matchesDept = deptId === 'All' || fac.departmentId === deptId;
      return matchesSearch && matchesDept;
    });
  });

  getDepartmentById(id: string): Department | undefined {
    return this.departmentsSignal().find(d => d.id === id);
  }

  getCollegeStats() {
    return {
      departmentsCount: this.departmentsSignal().length,
      facultyCount: this.facultySignal().length,
      totalStudents: this.departmentsSignal().reduce((acc, d) => acc + d.studentCount, 0),
      placementRate: '94.5%'
    };
  }
}