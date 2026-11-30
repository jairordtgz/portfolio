import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillCardComponent } from './skill-card/skill-card';
import { PortfolioService } from '../../core/services/portfolio';
import { Skill, SkillCategory } from '../../core/models/skill';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule, SkillCardComponent],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class SkillsComponent {
  private portfolioService = inject(PortfolioService);
  private skills: Skill[] = this.portfolioService.getSkills();
  categories: SkillCategory[] = ['Frontend', 'Backend', 'Bases de datos', 'Herramientas'];
  selectedCategory: SkillCategory = 'Frontend';

  get selectedSkills(): Skill[] {
    return this.skills.filter(skill => skill.category === this.selectedCategory);
  }

  selectCategory(category: SkillCategory): void {
    this.selectedCategory = category;
  }
}