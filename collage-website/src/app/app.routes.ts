import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Home | Apex College of Arts, Science & Commerce',
    loadComponent: () => import('./pages/home/home.component').then(m => m.Home)
  },
  {
    path: 'about',
    title: 'About Us | Apex College',
    loadComponent: () => import('./pages/about/about.component').then(m => m.About)
  },
  {
    path: 'departments',
    title: 'Academic Departments | Apex College',
    loadComponent: () => import('./pages/departments/departments.component').then(m => m.Departments)
  },
  {
    path: 'departments/:id',
    title: 'Department Details | Apex College',
    loadComponent: () => import('./pages/department-detail/department-detail.component').then(m => m.DepartmentDetail)
  },
  {
    path: 'faculty',
    title: 'Faculty Directory | Apex College',
    loadComponent: () => import('./pages/faculty/faculty.component').then(m => m.Faculty)
  },
  {
    path: 'contact',
    title: 'Contact & Admission Inquiry | Apex College',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.Contact)
  },
  {
    path: '**',
    redirectTo: ''
  }
];

