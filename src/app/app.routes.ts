import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { guestGuard } from './core/guards/guest.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  {
    path: 'admin',
    canActivate: [authGuard, roleGuard(['ADMIN'])],
    loadComponent: () => import('./features/admin/layout/admin-layout').then(m => m.AdminLayout),
    loadChildren: () => import('./features/admin/admin.routes').then(m => m.adminRoutes)
  },
  {
    path: 'human-resource',
    canActivate: [authGuard, roleGuard(['HR_MANAGER'])],
    loadComponent: () => import('./features/human-resource/layout/human-resource-layout').then(m => m.HumanResourceLayout),
    loadChildren: () => import('./features/human-resource/human-resource.routes').then(m => m.humanresourceRoutes)
  },
  {
    path: 'resource-manager',
    canActivate: [authGuard, roleGuard(['RESOURCE_MANAGER'])],
    loadComponent: () => import('./features/resource-manager/layout/resource-manager-layout').then(m => m.ResourceManagerLayout),
    loadChildren: () => import('./features/resource-manager/rm.routes').then(m => m.resourcemanagerRoutes)
  },
  {
    path: 'project-manager',
    canActivate: [authGuard, roleGuard(['PROJECT_MANAGER'])],
    loadComponent: () => import('./features/project-manager/layout/project-manager-layout').then(m => m.ProjectManagerLayout),
    loadChildren: () => import('./features/project-manager/pm.routes').then(m => m.projectmanagerRoutes)
  },
  {
    path: 'employee',
    canActivate: [authGuard, roleGuard(['EMPLOYEE'])],
    loadComponent: () => import('./features/employee/layout/employee-layout').then(m => m.EmployeeLayout),
    loadChildren: () => import('./features/employee/employee.routes').then(m => m.employeeRoutes)
  },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./features/auth/login/login').then(m => m.Login)
  },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

