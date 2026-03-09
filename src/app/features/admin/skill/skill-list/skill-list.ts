import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Store } from '@ngrx/store';
import { BadgeComponent } from '../../../../shared/components/ui/badge/badge';
import { ButtonComponent } from '../../../../shared/components/ui/button/button';
import { SkillActions, selectAllSkills, selectSkillLoading } from '../../../../store';

@Component({
  selector: 'app-skill-list',
  standalone: true,
  imports: [CommonModule, RouterModule, BadgeComponent, ButtonComponent],
  template: `
<div class="p-6">
  <div class="flex items-center justify-between mb-6">
    <div>
      <h1 class="text-2xl font-semibold text-gray-800 dark:text-white/90">Skills Management</h1>
      <p class="text-sm text-gray-500 dark:text-gray-400">Define and manage technical skills available in the platform</p>
    </div>
    <app-button variant="primary" size="md" [routerLink]="['/admin/skills/create']">
      <span class="flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 4.16666V15.8333M4.16669 10H15.8334" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        Add Skill
      </span>
    </app-button>
  </div>

  <div class="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
    <div class="max-w-full overflow-x-auto">
      <table class="min-w-full">
        <thead class="border-b border-gray-100 dark:border-white/[0.05]">
          <tr>
            <th class="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 uppercase tracking-wider">Skill Name</th>
            <th class="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 uppercase tracking-wider">Category</th>
            <th class="px-5 py-3 font-medium text-gray-500 text-start text-theme-xs dark:text-gray-400 uppercase tracking-wider">Status</th>
            <th class="px-5 py-3 font-medium text-gray-500 text-end text-theme-xs dark:text-gray-400 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-gray-100 dark:divide-white/[0.05]">
          @for (skill of skills$ | async; track skill.id || $index) {

          <tr class="hover:bg-gray-50 dark:hover:bg-white/[0.02] transition-colors">

            <td class="px-5 py-4">
              <span class="block font-medium text-gray-800 text-theme-sm dark:text-white/90">{{ skill.name }}</span>
            </td>
            <td class="px-5 py-4">
              <span class="px-2 py-1 rounded text-xs font-medium bg-gray-100 dark:bg-white/5 text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-white/10">
                {{ skill.category }}
              </span>
            </td>
            <td class="px-5 py-4">
              <app-badge [color]="skill.active ? 'success' : 'error'" variant="light" size="sm">
                {{ skill.active ? 'Active' : 'Inactive' }}
              </app-badge>
            </td>
            <td class="px-5 py-4 text-end">
              <div class="flex justify-end gap-3">
                <button [routerLink]="['/admin/skills', skill.id, 'edit']" class="text-gray-500 hover:text-brand-500 transition-colors">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                </button>
                <button (click)="deleteSkill(skill.id!)" class="text-error-500 hover:opacity-80 transition-opacity">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                </button>
                <button (click)="toggleStatus(skill)" [class.text-error-500]="skill.active" [class.text-success-500]="!skill.active" class="hover:opacity-80 transition-opacity">
                  @if (skill.active) {
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="9" y1="9" x2="15" y2="15"/><line x1="15" y1="9" x2="9" y2="15"/></svg>
                  } @else {
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                  }
                </button>
              </div>
            </td>

          </tr>
          }
        </tbody>
      </table>
    </div>
  </div>
</div>
  `,
})

export class SkillListComponent implements OnInit {
  private readonly store = inject(Store);

  skills$ = this.store.select(selectAllSkills);
  loading$ = this.store.select(selectSkillLoading);

  ngOnInit() {
    this.store.dispatch(SkillActions.loadSkills());
  }

  toggleStatus(skill: any) {
    if (skill.id) {
      this.store.dispatch(SkillActions.updateSkill({ 
        id: skill.id, 
        skill: { ...skill, active: !skill.active } 
      }));
    }
  }

  deleteSkill(id: number) {

    if (id && confirm('Are you sure you want to delete this skill?')) {
      this.store.dispatch(SkillActions.deleteSkill({ id }));
    }
  }
}

