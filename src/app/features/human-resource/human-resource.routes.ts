import { Routes } from '@angular/router';

export const humanresourceRoutes: Routes = [
  { path: '', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
  { path: 'employees', loadComponent: () => import('./employee/employee-list/employee-list').then(m => m.EmployeeList) },
  { path: 'employees/:id', loadComponent: () => import('./employee/employee-details/employee-details').then(m => m.EmployeeDetails) },
  { path: 'employees/:id/details', loadComponent: () => import('./employee/employee-details/employee-details').then(m => m.EmployeeDetails) },
  { path: 'employees/:id/edit', loadComponent: () => import('./employee/employee-form/employee-form').then(m => m.EmployeeForm) },
  { path: 'employees/:id/skills/add', loadComponent: () => import('./employee/employee-skill-add/employee-skill-add').then(m => m.EmployeeSkillAdd) },
  { path: 'absences', loadComponent: () => import('./absence/absence-list/absence-list').then(m => m.AbsenceList) },
  { path: 'absences/add', loadComponent: () => import('./absence/absence-form/absence-form').then(m => m.AbsenceForm) },
  { path: 'absences/:id/edit', loadComponent: () => import('./absence/absence-form/absence-form').then(m => m.AbsenceForm) },
  { path: 'responsibilities', loadComponent: () => import('./responsibility/responsibility-list/responsibility-list').then(m => m.ResponsibilityList) },
  { path: 'responsibilities/assign', loadComponent: () => import('./responsibility/responsibility-form/responsibility-form').then(m => m.ResponsibilityForm) },
  { path: 'responsibilities/:id/edit', loadComponent: () => import('./responsibility/responsibility-form/responsibility-form').then(m => m.ResponsibilityForm) }
];
