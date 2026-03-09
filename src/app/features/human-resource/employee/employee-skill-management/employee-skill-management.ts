import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';

@Component({
  selector: 'app-employee-skill-management',
  standalone: true,
  imports: [CommonModule, FormsModule, BadgeComponent],
  templateUrl: './employee-skill-management.html',
})
export class EmployeeSkillManagement {
  @Input() employeeId?: number;

  skills = [
    { id: 1, name: 'Angular Framework', level: 'EXPERT', lastUpdatedAt: new Date('2024-02-15T12:00:00Z') },
    { id: 2, name: 'Spring Boot', level: 'INTERMEDIATE', lastUpdatedAt: new Date('2024-01-10T15:30:00Z') },
    { id: 3, name: 'Tailwind CSS', level: 'EXPERT', lastUpdatedAt: new Date('2024-03-20T09:15:00Z') },
  ];

  availableSkills = [
    { id: 4, name: 'Docker & Kubernetes' },
    { id: 5, name: 'React JS' },
    { id: 6, name: 'PostgreSQL' }
  ];

  levels = ['BEGINNER', 'INTERMEDIATE', 'EXPERT'];

  showAddForm = false;
  newSkillId: string | null = null;
  newSkillLevel = 'BEGINNER';

  editingSkillId: number | null = null;
  editingLevel = '';

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
    this.newSkillId = null;
    this.newSkillLevel = 'BEGINNER';
  }

  addSkill() {
    if (this.newSkillId) {
      const skillOption = this.availableSkills.find(s => s.id === Number(this.newSkillId));
      if (skillOption) {
        this.skills.push({
          id: Date.now(),
          name: skillOption.name,
          level: this.newSkillLevel,
          lastUpdatedAt: new Date()
        });
        this.availableSkills = this.availableSkills.filter(s => s.id !== Number(this.newSkillId));
        this.toggleAddForm();
      }
    }
  }

  startEdit(skill: any) {
    this.editingSkillId = skill.id;
    this.editingLevel = skill.level;
  }

  saveEdit(skill: any) {
    skill.level = this.editingLevel;
    skill.lastUpdatedAt = new Date();
    this.editingSkillId = null;
  }

  cancelEdit() {
    this.editingSkillId = null;
  }

  removeSkill(skill: any) {
    this.skills = this.skills.filter(s => s.id !== skill.id);
    this.availableSkills.push({ id: skill.id, name: skill.name });
  }
}
