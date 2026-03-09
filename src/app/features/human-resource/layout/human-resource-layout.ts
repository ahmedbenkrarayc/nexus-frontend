import { Component } from '@angular/core';
import { AppLayoutComponent } from '../../../shared/layout/app-layout/app-layout';

@Component({
  selector: 'app-human-resource-layout',
  imports: [AppLayoutComponent],
  templateUrl: './human-resource-layout.html',
  styleUrls: ['./human-resource-layout.css'],
})
export class HumanResourceLayout {
  navItems = [
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
      name: "Dashboard",
      subItems: [
        { name: "Overview", path: "/human-resource" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`,
      name: "Employees",
      subItems: [
        { name: "List", path: "/human-resource/employees" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>`,
      name: "Absences",
      subItems: [
        { name: "List", path: "/human-resource/absences" },
        { name: "Record", path: "/human-resource/absences/add" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`,
      name: "Responsibilities",
      subItems: [
        { name: "List", path: "/human-resource/responsibilities" },
        { name: "Assign Manager", path: "/human-resource/responsibilities/assign" }
      ]
    }
  ];
}
