import { Routes } from '@angular/router';

export const adminRoutes: Routes = [
  { path: '', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
  { path: 'users', loadComponent: () => import('./users/users').then(m => m.Users) },
  { path: 'campuses', loadComponent: () => import('./campus/campus-list/campus-list').then(m => m.CampusListComponent) },
  { path: 'campuses/create', loadComponent: () => import('./campus/campus-form/campus-form').then(m => m.CampusFormComponent) },
  { path: 'campuses/:id/edit', loadComponent: () => import('./campus/campus-form/campus-form').then(m => m.CampusFormComponent) },
  { path: 'campuses/:id', loadComponent: () => import('./campus/campus-details/campus-details').then(m => m.CampusDetailsComponent) },
  { path: 'employees', loadComponent: () => import('./employee/employee-list/employee-list').then(m => m.EmployeeListComponent) },
  { path: 'employees/create', loadComponent: () => import('./employee/employee-form/employee-form').then(m => m.EmployeeFormComponent) },
  { path: 'employees/:id/edit', loadComponent: () => import('./employee/employee-form/employee-form').then(m => m.EmployeeFormComponent) },
  { path: 'employees/:id', loadComponent: () => import('./employee/employee-details/employee-details').then(m => m.EmployeeDetailsComponent) },
  { path: 'skills', loadComponent: () => import('./skill/skill-list/skill-list').then(m => m.SkillListComponent) },
  { path: 'skills/create', loadComponent: () => import('./skill/skill-form/skill-form').then(m => m.SkillFormComponent) },
  { path: 'skills/:id/edit', loadComponent: () => import('./skill/skill-form/skill-form').then(m => m.SkillFormComponent) }
];





