import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Card } from '../../components/common/card/card.component';
import { Button } from '../../components/common/button/button.component';
import { DepartmentCategory } from '../../models/department.model';
import { CollegeDataService } from '../../services/college-data.service';

@Component({
  selector: 'app-departments',
  imports: [RouterLink, Card, Button],
  templateUrl: './departments.component.html',
  styleUrl: './departments.component.scss',
})
export class Departments {
  private dataService = inject(CollegeDataService);
  categories: (DepartmentCategory | 'All')[] = ['All', 'Science', 'Commerce', 'Arts'];
  searchQuery = this.dataService.departmentSearchQuery;
  selectedCategory = this.dataService.selectedCategory;
  filteredDepartments = this.dataService.filteredDepartments;
  onSearchInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.dataService.departmentSearchQuery.set(val);
  }
  clearSearch() {
    this.dataService.departmentSearchQuery.set('');
  }
  selectCategory(category: DepartmentCategory | 'All') {
    this.dataService.selectedCategory.set(category);
  }
  resetFilters() {
    this.dataService.departmentSearchQuery.set('');
    this.dataService.selectedCategory.set('All');
  }
}
