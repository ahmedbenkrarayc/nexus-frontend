import { Routes } from '@angular/router';

export const resourcemanagerRoutes: Routes = [
  { path: '', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) },
  { path: 'resources', loadComponent: () => import('./resources/resources').then(m => m.Resources) },
  { path: 'resources/:id', loadComponent: () => import('./resources/resource-details/resource-details').then(m => m.ResourceDetails) },
  { path: 'requests', loadComponent: () => import('./requests/requests').then(m => m.Requests) },
  { path: 'requests/:id', loadComponent: () => import('./requests/request-review/request-review').then(m => m.RequestReview) }
];
