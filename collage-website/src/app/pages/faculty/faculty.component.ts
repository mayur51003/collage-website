import { Component, inject } from '@angular/core';
import { CollegeDataService } from '../../services/college-data.service';
import { Card } from '../../components/common/card/card.component';
import { Button } from '../../components/common/button/button.component';

@Component({
  selector: 'app-faculty',
  imports: [Card, Button],
  templateUrl: './faculty.component.html',
  styleUrl: './faculty.component.scss',
})
export class Faculty {
  private dataService = inject(CollegeDataService);
  searchQuery = this.dataService.facultySearchQuery;
  selectedDept = this.dataService.selectedFacultyDept;
  departments = this.dataService.departments;
  filteredFaculty = this.dataService.filteredFaculty;
  onSearchInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.dataService.facultySearchQuery.set(val);
  }
  clearSearch() {
    this.dataService.facultySearchQuery.set('');
  }
  onDeptChange(event: Event) {
    const val = (event.target as HTMLSelectElement).value;
    this.dataService.selectedFacultyDept.set(val);
  }
  resetFilters() {
    this.dataService.facultySearchQuery.set('');
    this.dataService.selectedFacultyDept.set('All');
  }
}
