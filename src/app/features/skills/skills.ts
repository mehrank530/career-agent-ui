
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Skill {
  id: number;
  name: string;
  category: string;
  level: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills {
  skills: Skill[] = [
    { id: 1, name: 'Java', category: 'Programming', level: 'Advanced' },
    { id: 2, name: 'Spring Boot', category: 'Backend', level: 'Advanced' },
    { id: 3, name: 'Angular', category: 'Frontend', level: 'Intermediate' },
    { id: 4, name: 'SQL', category: 'Database', level: 'Intermediate' },
    { id: 5, name: 'Docker', category: 'DevOps', level: 'Beginner' }
  ];

  skillName = '';
  skillCategory = 'Programming';
  skillLevel = 'Intermediate';

  editingSkillId: number | null = null;

  get categories(): string[] {
    return [...new Set(this.skills.map(skill => skill.category))];
  }

  get totalSkills(): number {
    return this.skills.length;
  }

  get advancedSkills(): number {
    return this.skills.filter(skill => skill.level === 'Advanced').length;
  }

  get intermediateSkills(): number {
    return this.skills.filter(skill => skill.level === 'Intermediate').length;
  }

  saveSkill(): void {
    const name = this.skillName.trim();

    if (!name) return;

    if (this.editingSkillId !== null) {
      this.skills = this.skills.map(skill =>
        skill.id === this.editingSkillId
          ? {
              ...skill,
              name,
              category: this.skillCategory,
              level: this.skillLevel
            }
          : skill
      );
    } else {
      this.skills = [
        ...this.skills,
        {
          id: Date.now(),
          name,
          category: this.skillCategory,
          level: this.skillLevel
        }
      ];
    }

    this.resetForm();
  }

  editSkill(skill: Skill): void {
    this.editingSkillId = skill.id;
    this.skillName = skill.name;
    this.skillCategory = skill.category;
    this.skillLevel = skill.level;
  }

  deleteSkill(id: number): void {
    this.skills = this.skills.filter(skill => skill.id !== id);

    if (this.editingSkillId === id) {
      this.resetForm();
    }
  }

  resetForm(): void {
    this.skillName = '';
    this.skillCategory = 'Programming';
    this.skillLevel = 'Intermediate';
    this.editingSkillId = null;
  }

  getLevelClass(level: string): string {
    return level.toLowerCase();
  }
}
