import { Routes } from '@angular/router';

export const employeeRoutes: Routes = [
  { path: '', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
  { path: 'profile', loadComponent: () => import('./profile/profile').then(m => m.Profile) },
  
  // Self-Service
  { 
    path: 'projects', 
    loadComponent: () => import('./self-service/my-projects/my-projects').then(m => m.MyProjectsComponent) 
  },
  { 
    path: 'projects/:id', 
    loadComponent: () => import('./self-service/project-details/project-details').then(m => m.ProjectDetailsComponent) 
  },
  { 
    path: 'requests', 
    loadComponent: () => import('./self-service/my-requests/my-requests').then(m => m.MyRequestsComponent) 
  },
  { 
    path: 'requests/:id', 
    loadComponent: () => import('./self-service/request-details/request-details').then(m => m.RequestDetailsComponent) 
  },
  { 
    path: 'skills', 
    loadComponent: () => import('./self-service/my-skills/my-skills').then(m => m.MySkillsComponent) 
  },
  { 
    path: 'absences', 
    loadComponent: () => import('./self-service/my-absences/my-absences').then(m => m.MyAbsencesComponent) 
  }
];
