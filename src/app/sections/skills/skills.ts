import { Component, inject } from '@angular/core';
import { SkillCardComponent } from './skill-card/skill-card';
import { PortfolioService } from '../../core/services/portfolio';
import { Skill, SkillCategory } from '../../core/models/skill';
import { RevealDirective } from '../../core/directives/reveal';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [SkillCardComponent, RevealDirective],
  templateUrl: './skills.html'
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
