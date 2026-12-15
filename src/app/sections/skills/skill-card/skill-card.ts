import { Component, Input } from '@angular/core';
import { Skill } from '../../../core/models/skill';

@Component({
  selector: 'app-skill-card',
  standalone: true,
  templateUrl: './skill-card.html'
})
export class SkillCardComponent {
  @Input({ required: true }) skill!: Skill;
  isFlipped = false;

  toggle(): void {
    this.isFlipped = !this.isFlipped;
  }
}
