export type SkillCategory = 'Frontend' | 'Backend' | 'Bases de datos' | 'Herramientas';

export interface Skill {
  id: string;
  name: string;
  icon: string;
  description: string;
  category: SkillCategory;
}