import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio';
import { Experience } from '../../core/models/experience';
import { RevealDirective } from '../../core/directives/reveal';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './experience.html'
})
export class ExperienceComponent {
  private portfolioService = inject(PortfolioService);
  experience: Experience[] = this.portfolioService.getExperience();
}
