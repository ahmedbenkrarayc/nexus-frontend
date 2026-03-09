import { Component } from '@angular/core';
import { AppLayoutComponent } from '../../../shared/layout/app-layout/app-layout';

@Component({
  selector: 'app-project-manager-layout',
  imports: [AppLayoutComponent],
  templateUrl: './project-manager-layout.html',
  styleUrls: ['./project-manager-layout.css'],
})
export class ProjectManagerLayout {
  navItems = [
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
      name: 'Dashboard',
      subItems: [
        { name: 'Overview', path: '/project-manager' },
      ],
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
      name: 'Projects',
      subItems: [
        { name: 'My Projects', path: '/project-manager/projects' },
        { name: 'New Project', path: '/project-manager/projects/create' },
      ],
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      name: 'Staffing',
      subItems: [
        { name: 'Allocation Requests', path: '/project-manager/requests' },
      ],
    },
  ];
}
