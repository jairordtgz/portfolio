import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio';
import { Education } from '../../core/models/education';
import { RevealDirective } from '../../core/directives/reveal';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './education.html'
})
export class EducationComponent {
  private portfolioService = inject(PortfolioService);
  education: Education[] = this.portfolioService.getEducation();
}
