import { Component } from '@angular/core';
import { SectionTitle } from '../../components/common/section-title/section-title.component';

@Component({
  selector: 'app-about',
  imports: [SectionTitle],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class About {}
