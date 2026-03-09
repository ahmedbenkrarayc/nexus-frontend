import { Routes } from '@angular/router';

export const projectmanagerRoutes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) 
  },
  { 
    path: 'projects', 
    loadComponent: () => import('./projects/projects').then(m => m.Projects) 
  },
  { 
    path: 'projects/create', 
    loadComponent: () => import('./projects/project-form/project-form').then(m => m.ProjectFormComponent) 
  },
  { 
    path: 'projects/:id', 
    loadComponent: () => import('./projects/project-details/project-details').then(m => m.ProjectDetailsComponent) 
  },
  { 
    path: 'projects/:id/edit', 
    loadComponent: () => import('./projects/project-form/project-form').then(m => m.ProjectFormComponent) 
  },
  { 
    path: 'projects/:id/search-candidates', 
    loadComponent: () => import('./projects/candidate-search/candidate-search').then(m => m.CandidateSearchComponent) 
  },
  { 
    path: 'projects/:id/requests/create', 
    loadComponent: () => import('./projects/allocation-request-create/allocation-request-create').then(m => m.AllocationRequestCreateComponent) 
  },
  { 
    path: 'requests', 
    loadComponent: () => import('./requests/allocation-request-list/allocation-request-list').then(m => m.AllocationRequestListComponent) 
  },
  { 
    path: 'requests/:id', 
    loadComponent: () => import('./requests/allocation-request-details/allocation-request-details').then(m => m.AllocationRequestDetailsComponent) 
  }
];
