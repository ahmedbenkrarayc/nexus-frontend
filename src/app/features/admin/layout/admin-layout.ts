import { Component } from '@angular/core';
import { AppLayoutComponent } from '../../../shared/layout/app-layout/app-layout';

@Component({
  selector: 'app-admin-layout',
  imports: [AppLayoutComponent],
  templateUrl: './admin-layout.html',
  styleUrls: ['./admin-layout.css'],
})
export class AdminLayout {
  navItems = [
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
      name: "Admin Dashboards",
      subItems: [
        { name: "Overview", path: "/admin" },
        { name: "Users", path: "/admin/users" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
      name: "Campus Management",
      subItems: [
        { name: "List", path: "/admin/campuses" },
        { name: "Create", path: "/admin/campuses/create" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      name: "Employee Management",
      subItems: [
        { name: "List", path: "/admin/employees" },
        { name: "Create", path: "/admin/employees/create" }
      ]
    },
    {
      icon: `<svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>`,
      name: "Skills Management",
      subItems: [
        { name: "List", path: "/admin/skills" },
        { name: "Create", path: "/admin/skills/create" }
      ]
    }



  ];
}
