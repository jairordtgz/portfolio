import { Component, inject } from '@angular/core';
import { RevealDirective } from '../../core/directives/reveal';
import { PortfolioService } from '../../core/services/portfolio';
import { Testimonial } from '../../core/models/testimonial';

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './testimonials.html'
})
export class TestimonialsComponent {
  private portfolioService = inject(PortfolioService);
  testimonials: Testimonial[] = this.portfolioService.getTestimonials();
}