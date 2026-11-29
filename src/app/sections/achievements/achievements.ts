import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioService } from '../../core/services/portfolio';
import { Achievement } from '../../core/models/achievement';

@Component({
  selector: 'app-achievements',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './achievements.html',
  styleUrls: ['./achievements.css']
})
export class AchievementsComponent {
  private portfolioService = inject(PortfolioService);
  achievements: Achievement[] = this.portfolioService.getAchievements();

  pageSize = 3;
  currentPage = signal(0);

  paginatedAchievements = computed(() => {
    const start = this.currentPage() * this.pageSize;
    return this.achievements.slice(start, start + this.pageSize);
  });

  totalPages = computed(() =>
    Math.ceil(this.achievements.length / this.pageSize)
  );

  pages = computed(() =>
    Array.from({ length: this.totalPages() }, (_, i) => i)
  );

  goToPage(page: number): void {
    this.currentPage.set(page);
  }
}