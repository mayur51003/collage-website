import { Component, computed, inject } from '@angular/core';
import { CollegeDataService } from '../../services/college-data.service';
import { RouterLink } from '@angular/router';
import { SectionTitle } from '../../components/common/section-title/section-title.component';
import { Card } from '../../components/common/card/card.component';
import { Button } from '../../components/common/button/button.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, SectionTitle, Card, Button],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class Home {
  private dataService = inject(CollegeDataService);
  stats = computed(() => this.dataService.getCollegeStats());
  featuredDepartments = computed(() => this.dataService.departments().slice(0, 3));
  testimonials = this.dataService.testimonials;
  gallery = this.dataService.gallery;
  highlights = this.dataService.highlights;
}
