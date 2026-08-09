import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CollegeDataService } from '../../services/college-data.service';
import { Button } from '../../components/common/button/button.component';

@Component({
  selector: 'app-department-detail',
  imports: [RouterLink, Button],
  templateUrl: './department-detail.component.html',
  styleUrl: './department-detail.component.scss',
})
export class DepartmentDetail {
  private dataService = inject(CollegeDataService);
  id = input.required<string>();
  department = computed(() => this.dataService.getDepartmentById(this.id()));
  facultyMembers = computed(() =>
    this.dataService.faculty().filter(f => f.departmentId === this.id())
  );
}
