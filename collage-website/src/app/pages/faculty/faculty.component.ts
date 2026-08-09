import { Component, computed, inject } from '@angular/core';
import { CollegeDataService } from '../../services/college-data.service';
import { Card } from '../../components/common/card/card.component';
import { Button } from '../../components/common/button/button.component';
import { Select, SelectOption } from '../../components/common/select/select.component';

@Component({
  selector: 'app-faculty',
  imports: [Card, Button, Select],
  templateUrl: './faculty.component.html',
  styleUrl: './faculty.component.scss',
})
export class Faculty {
  private dataService = inject(CollegeDataService);
  searchQuery = this.dataService.facultySearchQuery;
  selectedDept = this.dataService.selectedFacultyDept;
  departments = this.dataService.departments;
  filteredFaculty = this.dataService.filteredFaculty;

  deptOptions = computed<SelectOption[]>(() => {
    const opts: SelectOption[] = [{ value: 'All', label: 'All Departments' }];
    for (const dept of this.departments()) {
      opts.push({ value: dept.id, label: dept.name });
    }
    return opts;
  });

  onSearchInput(event: Event) {
    const val = (event.target as HTMLInputElement).value;
    this.dataService.facultySearchQuery.set(val);
  }

  clearSearch() {
    this.dataService.facultySearchQuery.set('');
  }

  onDeptSelect(val: string) {
    this.dataService.selectedFacultyDept.set(val);
  }

  resetFilters() {
    this.dataService.facultySearchQuery.set('');
    this.dataService.selectedFacultyDept.set('All');
  }
}
